(function () {
  'use strict';

  /* ======================================================
     KONFIGURATION – vor dem Livegang anpassen
     ====================================================== */
  var CONFIG = {
    // Formulardienst: Web3Forms (https://web3forms.com). Den Access Key aus dem Web3Forms-Dashboard
    // hier eintragen (öffentlicher Formular-Schlüssel, kein Passwort).
    // Ohne Access Key = Vorschau-Modus: Es wird NICHTS übertragen und KEIN Erfolg angezeigt.
    formEndpoint: 'https://api.web3forms.com/submit',
    formAccessKey: '5e153457-5573-4245-8139-a48ce788f02c',
    formFromName: 'EcomFix Website',
    // Kontaktdaten laut plusfix.de/impressum
    contactEmail: 'info@plusfix.de',
    contactPhone: '+49 30 75438299',
    requestTimeoutMs: 15000
  };

  /*CALC:START*/
  var PRICING = {
    base: 159, perChannel: 29.90, includedOrders: 2500, maxOrders: 25000,
    orderTiers: [[2500, 0], [5000, 4.90], [10000, 9.90]], orderBlock: 5000, orderStep: 4.90,
    includedReceipts: 500, receiptBlock: 500, receiptFirst: 24.90, receiptStep: 25, maxReceipts: 20000,
    maxAdditional: 30, maxOther: 20, termMonths: 12
  };
  // PlusFix Jahresabschlussservice – Pakete nach Jahreseinnahmen (netto)
  var JA_PACKAGES = [
    { id: 'lite', name: 'Lite', range: '0 – 10.000 €', monthly: 19 },
    { id: 'startup', name: 'Startup', range: '10.001 – 25.000 €', monthly: 29 },
    { id: 'basic', name: 'Basic', range: '25.001 – 100.000 €', monthly: 59 },
    { id: 'plus', name: 'Plus', range: '100.001 – 250.000 €', monthly: 99 },
    { id: 'premium', name: 'Premium', range: '250.001 – 500.000 €', monthly: 149 },
    { id: 'scale', name: 'Scale', range: '500.001 – 750.000 €', monthly: 199 },
    { id: 'enterprise', name: 'Enterprise', range: '750.001 – 1.500.000 €', monthly: 299 },
    { id: 'platinum', name: 'Platinum', range: 'über 1.500.000 €', monthly: 399, from: true }
  ];
  // Förderquote nach Bundesland: alte Bundesländer (inkl. Berlin) 50 %, neue Bundesländer 80 %
  var FUNDING = { alt: 0.5, neu: 0.8 };
  var STATES = {
    BW: ['Baden-Württemberg', 'alt'], BY: ['Bayern', 'alt'], BE: ['Berlin', 'alt'], BB: ['Brandenburg', 'neu'],
    HB: ['Bremen', 'alt'], HH: ['Hamburg', 'alt'], HE: ['Hessen', 'alt'], MV: ['Mecklenburg-Vorpommern', 'neu'],
    NI: ['Niedersachsen', 'alt'], NW: ['Nordrhein-Westfalen', 'alt'], RP: ['Rheinland-Pfalz', 'alt'], SL: ['Saarland', 'alt'],
    SN: ['Sachsen', 'neu'], ST: ['Sachsen-Anhalt', 'neu'], SH: ['Schleswig-Holstein', 'alt'], TH: ['Thüringen', 'neu']
  };
  var KNOWN_SYSTEMS = ['DATEV', 'Lexware', 'sevDesk', 'Agenda'];

  function round2(n) { return Math.round(n * 100) / 100; }
  function parseIntStrict(v) {
    if (v === null || v === undefined) return NaN;
    var s = String(v).trim();
    if (s === '' || !/^-?\d+$/.test(s)) return NaN;
    return parseInt(s, 10);
  }
  function parseCount(raw, emptyMsg) {
    if (raw === '' || raw === null || raw === undefined) return { error: emptyMsg };
    var n = typeof raw === 'number' ? raw : Number(String(raw).trim().replace(',', '.'));
    if (!isFinite(n)) return { error: 'Bitte gib eine Zahl ein.' };
    if (n < 0) return { error: 'Die Anzahl darf nicht negativ sein.' };
    if (Math.floor(n) !== n) return { error: 'Bitte gib eine ganze Zahl ein.' };
    return { value: n };
  }

  /** Belegpakete: 500 inklusive; bis 1.000 = 24,90 €, bis 1.500 = 49,90 €, je weitere 500 = +25 € */
  function receiptBlocks(n) { return n <= PRICING.includedReceipts ? 0 : Math.ceil((n - PRICING.includedReceipts) / PRICING.receiptBlock); }
  function receiptCost(n) { var b = receiptBlocks(n); return b === 0 ? 0 : round2(PRICING.receiptFirst + (b - 1) * PRICING.receiptStep); }
  function receiptLimit(n) { return PRICING.includedReceipts + receiptBlocks(n) * PRICING.receiptBlock; }
  /** Bestellstaffel: bis 2.500 inklusive; bis 5.000 = 4,90 €, bis 10.000 = 9,90 €, je weitere 5.000 = +4,90 €; über 25.000 individuell */
  function orderLimit(n) {
    var t = PRICING.orderTiers;
    for (var i = 0; i < t.length; i++) if (n <= t[i][0]) return t[i][0];
    var top = t[t.length - 1][0];
    return top + Math.ceil((n - top) / PRICING.orderBlock) * PRICING.orderBlock;
  }
  function orderCost(n) {
    var t = PRICING.orderTiers;
    for (var i = 0; i < t.length; i++) if (n <= t[i][0]) return t[i][1];
    var top = t[t.length - 1];
    return round2(top[1] + Math.ceil((n - top[0]) / PRICING.orderBlock) * PRICING.orderStep);
  }
  function jaPackage(id) { for (var i = 0; i < JA_PACKAGES.length; i++) if (JA_PACKAGES[i].id === id) return JA_PACKAGES[i]; return null; }
  function fundingFor(code) { var st = STATES[code]; return st ? { code: code, name: st[0], region: st[1], rate: FUNDING[st[1]] } : null; }

  /**
   * Preislogik:
   *   Monatlich = 159 € + weitere Kanäle × 29,90 € + Bestellstaffel + Belegpaket + (optional) Jahresabschluss-Paket
   *   Gesamtkosten = Monatlich × 12 (Laufzeit); Förderung = Gesamtkosten × 50 % / 80 % je Bundesland
   *   Bestellungen > 25.000 (oder Belege > 20.000): Individuelles Angebot – kein Gesamtpreis
   *   Steuerberater (annual = 'stb'): Vergütung nach StBVV, nicht im Preis enthalten
   */
  function calculatePrice(input) {
    var errors = {};
    var extra = input.additionalChannels;
    if (typeof extra !== 'number' || !isFinite(extra) || Math.floor(extra) !== extra || extra < 0 || extra > PRICING.maxAdditional) {
      errors.channels = 'Bitte gib eine gültige Anzahl an Verkaufskanälen an (ganze Zahl, 0 bis ' + PRICING.maxAdditional + ' weitere).';
    }
    var o = parseCount(input.orders, 'Bitte gib deine monatlichen Bestellungen an.');
    if (o.error) errors.orders = o.error;
    var rRaw = input.receipts;
    var r = (rRaw === undefined || rRaw === null || (rRaw === '' && input.receiptsOptional)) ? { value: 0, missing: true } : parseCount(rRaw, 'Bitte gib deine Belege pro Monat an.');
    if (r.error) errors.receipts = r.error;
    var annual = input.annual || 'none';
    var pkg = null;
    if (annual === 'plusfix') { pkg = jaPackage(input.jaPackage); if (!pkg) errors.ja = 'Bitte wähle deine Jahreseinnahmen, um das passende Paket zu berechnen.'; }
    if (Object.keys(errors).length) return { status: 'invalid', errors: errors };

    var out = {
      channels: extra + 1, additionalChannels: extra, orders: o.value, receipts: r.value, receiptsMissing: !!r.missing,
      base: PRICING.base, extraCost: extra * PRICING.perChannel,
      orderCost: o.value > PRICING.maxOrders ? 0 : orderCost(o.value), orderLimit: o.value > PRICING.maxOrders ? PRICING.maxOrders : orderLimit(o.value),
      receiptCost: receiptCost(r.value), receiptLimit: receiptLimit(r.value),
      annual: annual, ja: pkg, jaCost: pkg ? pkg.monthly : 0, from: !!(pkg && pkg.from),
      funding: fundingFor(input.state), termMonths: PRICING.termMonths
    };
    if (o.value > PRICING.maxOrders || r.value > PRICING.maxReceipts) { out.status = 'individual'; return out; }
    out.status = 'ok';
    out.monthly = round2(out.base + out.extraCost + out.orderCost + out.receiptCost + out.jaCost);
    out.price = out.monthly;
    out.total = round2(out.monthly * PRICING.termMonths);
    if (out.funding) {
      out.fundingAmount = round2(out.total * out.funding.rate);
      out.ownShare = round2(out.total - out.fundingAmount);
      out.ownMonthly = round2(out.ownShare / PRICING.termMonths);
    }
    return out;
  }

  function systemHint(system) {
    if (!system) return null;
    if (system === 'Keins') return 'none';
    return KNOWN_SYSTEMS.indexOf(system) > -1 ? 'known' : 'check';
  }
  /*CALC:END*/

  var root = document.documentElement;
  root.classList.add('js');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) root.classList.add('motion');

  var fmt = new Intl.NumberFormat('de-DE');
  var fmt2 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function eur(n) { return (Math.round(n) === round2(n) ? fmt.format(Math.round(n)) : fmt2.format(n)) + '\u00a0€'; }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function show(el, on) { if (el) el.hidden = !on; }

  var state = { prefill: null, prefillApplied: false, confirmed: false, current: null };

  /* ---------------- Router ---------------- */
  var pages = $$('.page');
  var pageIds = pages.map(function (p) { return p.id; });
  var NAV_PARENT = { amazon: 'schnittstellen', ebay: 'schnittstellen', shopify: 'schnittstellen', bestaetigung: 'analyse' };
  var metaDesc = $('meta[name="description"]');

  function activate(id, opts) {
    opts = opts || {};
    if (id === 'bestaetigung' && !state.confirmed) { id = 'analyse'; history.replaceState(null, '', '#analyse'); }
    var page = document.getElementById(id);
    pages.forEach(function (p) { p.classList.toggle('is-active', p === page); });
    state.current = id;
    if (page.getAttribute('data-title')) document.title = page.getAttribute('data-title');
    if (metaDesc && page.getAttribute('data-desc')) metaDesc.setAttribute('content', page.getAttribute('data-desc'));
    var navId = NAV_PARENT[id] || id;
    $$('[data-nav-link]').forEach(function (a) {
      if (a.getAttribute('data-nav-link') === navId) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    closeMenu();
    if (id === 'analyse') applyPrefill();
    observeReveals(page);
    if (opts.scrollTo) {
      var t = document.getElementById(opts.scrollTo);
      if (t) setTimeout(function () { t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); }, 30);
    } else {
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      root.style.scrollBehavior = '';
    }
    if (!opts.initial) {
      var h1 = page.querySelector('h1');
      if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    }
  }

  function route(initial) {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return activate('start', { initial: initial });
    if (pageIds.indexOf(id) > -1) return activate(id, { initial: initial });
    var el = document.getElementById(id);
    var host = el && el.closest('.page');
    if (host) {
      if (state.current !== host.id) activate(host.id, { initial: initial, scrollTo: id });
      else el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }
    if (initial) activate('start', { initial: true });
  }
  window.addEventListener('hashchange', function () { route(false); });

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (a.hasAttribute('data-skip')) {
      e.preventDefault();
      var h1 = $('.page.is-active h1');
      if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus(); }
      return;
    }
    var pc = a.getAttribute('data-prefill-channel');
    if (pc) { state.prefill = { source: 'landing', primary: pc }; state.prefillApplied = false; }
    var st = a.getAttribute('data-scroll-to');
    if (st) {
      e.preventDefault();
      var tgt = document.getElementById(st);
      if (tgt) tgt.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    if (href === '#' + state.current || (href === '#start' && !location.hash && state.current === 'start')) {
      e.preventDefault();
      if (state.current === 'analyse') applyPrefill();
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      closeMenu();
    }
  });

  /* ---------------- Header / Menu ---------------- */
  var header = $('[data-header]');
  var menuBtn = $('[data-menu-btn]');
  var nav = $('[data-nav]');
  function closeMenu() {
    if (!nav.classList.contains('is-open')) return;
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    $('[data-menu-label]').textContent = 'Menü öffnen';
    document.body.style.overflow = '';
  }
  menuBtn.addEventListener('click', function () {
    var open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    $('[data-menu-label]').textContent = open ? 'Menü schließen' : 'Menü öffnen';
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { var f = nav.querySelector('a'); if (f) f.focus(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menuBtn.focus(); }
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 960) closeMenu(); });
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Redaktionshinweise ---------------- */
  var notesBtn = $('[data-notes-toggle]');
  var todoCount = $$('.todo').length;
  notesBtn.textContent = 'Offene Punkte anzeigen (' + todoCount + ')';
  notesBtn.addEventListener('click', function () {
    var on = !document.body.classList.contains('show-notes');
    document.body.classList.toggle('show-notes', on);
    notesBtn.setAttribute('aria-pressed', String(on));
    notesBtn.textContent = (on ? 'Offene Punkte ausblenden (' : 'Offene Punkte anzeigen (') + todoCount + ')';
  });

  /* ---------------- Reveal ---------------- */
  var io = root.classList.contains('motion') ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  function observeReveals(scope) {
    $$('.reveal', scope).forEach(function (el, i) {
      if (!io) { el.classList.add('in'); return; }
      if (el.classList.contains('in')) return;
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
      io.observe(el);
    });
  }

  /* ---------------- Calculator ---------------- */
  function animateNumber(el, from, to) {
    if (reduceMotion || from === to || isNaN(from)) { el.textContent = eur(to); return; }
    var start = null, dur = 380;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = p < 1 ? eur(Math.round(from + (to - from) * e)) : eur(to);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function setFieldError(input, errEl, msg) {
    if (!errEl) return;
    if (msg) {
      errEl.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-alert"/></svg><span></span>';
      errEl.lastChild.textContent = msg;
      errEl.classList.add('is-visible');
      if (input) input.setAttribute('aria-invalid', 'true');
    } else {
      errEl.textContent = '';
      errEl.classList.remove('is-visible');
      if (input) input.removeAttribute('aria-invalid');
    }
  }
  function setNote(el, kind, text) {
    el.className = 'note' + (kind === 'warn' ? ' note--warn' : kind === 'fund' ? ' note--fund' : '');
    el.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-' + (kind === 'warn' ? 'alert' : kind === 'fund' ? 'percent' : 'info') + '"/></svg><span></span>';
    el.lastChild.textContent = text;
  }

  function systemNoteText(kind, name) {
    if (kind === 'known') return (name === 'sevDesk' ? 'sevdesk' : name) + ': Die konkrete Anbindung prüfen wir im Rahmen der kostenlosen Analyse.';
    if (kind === 'check') return 'Nicht gelistet? Kein Problem. EcomFix ist systemoffen – die technische Anbindung prüfen wir in der Analyse.';
    if (kind === 'none') return 'Kein Problem – wir besprechen in der Analyse, welche Lösung zu dir passt.';
    return '';
  }
  function fundingText(f) {
    if (!f) return '';
    return f.name + ' zählt zu den ' + (f.region === 'neu' ? 'neuen' : 'alten') + ' Bundesländern: Förderung von bis zu ' + Math.round(f.rate * 100) + ' % der Gesamtkosten möglich – vorbehaltlich der Fördervoraussetzungen.';
  }

  function mountCalc(host) {
    var p = 'c-' + host.getAttribute('data-calc') + '-';
    host.innerHTML = $('#tpl-calc').innerHTML.split('__P__').join(p);
    var form = $('form', host);
    var q = function (k) { return $('[data-c="' + k + '"]', host); };
    var r$ = function (k) { return $('[data-r-' + k + ']', host); };
    var els = {
      primaryOtherWrap: $('[data-c-primary-other]', host),
      extras: $$('[data-c-extras] input', host),
      other: q('otherCount'), otherErr: document.getElementById(p + 'otherCount-err'),
      orders: q('orders'), ordersErr: document.getElementById(p + 'orders-err'), range: q('ordersRange'),
      orLabel: r$('or-label'), or: r$('or'),
      receipts: q('receipts'), receiptsErr: document.getElementById(p + 'receipts-err'), rcRange: q('receiptsRange'),
      system: q('system'), systemOtherWrap: $('[data-c-system-other]', host), systemNote: $('[data-c-system-note]', host),
      jaWrap: $('[data-c-ja]', host), ja: q('ja'), jaErr: document.getElementById(p + 'ja-err'), stbNote: $('[data-c-stb]', host),
      state: q('state'), stateNote: $('[data-c-state-note]', host),
      result: $('[data-c-result]', host), amount: r$('amount'), unit: r$('unit'), label: r$('label'), from: r$('from'),
      msg: r$('msg'), lines: r$('lines'), extraLabel: r$('extra-label'), extra: r$('extra'),
      rcLabel: r$('rc-label'), rc: r$('rc'), jaRow: r$('ja-row'), jaLabel: r$('ja-label'), jaVal: r$('ja'), stbRow: r$('stb-row'),
      totalRow: r$('total-row'), total: r$('total'),
      yearBox: r$('year-box'), year: r$('year'), segs: $$('[data-seg]', host), fundOverlay: r$('fund-overlay'),
      legJa: r$('leg-ja'), legFund: r$('leg-fund'), fundLines: r$('fund-lines'), fundRate: r$('fund-rate'), fund: r$('fund'),
      own: r$('own'), ownM: r$('own-m'), fundHint: r$('fund-hint'),
      quota: r$('quota'), quotaText: r$('quota-text'), bar: r$('bar'), rcQuota: r$('rc-quota'), rcBar: r$('rc-bar'),
      sys: r$('sys'), sysText: r$('sys-text'), cta: r$('cta')
    };
    var last = { value: NaN };

    function read() {
      var primary = ($('input[name="' + p + 'primary"]:checked', host) || {}).value || 'Amazon';
      var annual = ($('input[name="' + p + 'annual"]:checked', host) || {}).value || 'none';
      var extras = els.extras.filter(function (i) { return i.checked && !i.disabled; }).map(function (i) { return i.value; });
      var other = parseIntStrict(els.other.value);
      return {
        primary: primary, primaryOther: q('primaryOther').value.trim(), extras: extras,
        otherCount: other, otherValid: !isNaN(other) && other >= 0 && other <= PRICING.maxOther,
        ordersRaw: els.orders.value, receiptsRaw: els.receipts.value,
        system: els.system.value, systemOther: q('systemOther').value.trim(), notes: q('notes').value.trim(),
        annual: annual, ja: els.ja.value, state: els.state.value
      };
    }

    function syncPrimary(primary) {
      els.extras.forEach(function (i) {
        var same = i.value === primary;
        i.disabled = same;
        if (same) i.checked = false;
        i.closest('.chip').title = same ? 'Bereits als primärer Kanal gewählt' : '';
      });
      show(els.primaryOtherWrap, primary === 'Anderer');
    }
    function syncRange(input, range, max) {
      var v = parseIntStrict(input.value);
      if (!isNaN(v) && v >= 0) range.value = Math.min(v, max);
      range.style.setProperty('--fill', (Number(range.value) / max) * 100 + '%');
    }

    function render() {
      var d = read();
      syncPrimary(d.primary);
      d = read();
      var additional = d.otherValid ? d.extras.length + d.otherCount : NaN;
      var r = calculatePrice({ additionalChannels: additional, orders: d.ordersRaw, receipts: d.receiptsRaw, annual: d.annual, jaPackage: d.ja, state: d.state });
      var E = r.errors || {};
      setFieldError(els.other, els.otherErr, !d.otherValid ? 'Bitte gib eine ganze Zahl zwischen 0 und ' + PRICING.maxOther + ' ein.' : E.channels || '');
      setFieldError(els.orders, els.ordersErr, E.orders || '');
      setFieldError(els.receipts, els.receiptsErr, E.receipts || '');
      setFieldError(els.ja, els.jaErr, E.ja || '');
      syncRange(els.orders, els.range, PRICING.maxOrders);
      syncRange(els.receipts, els.rcRange, 3000);

      // System
      var kind = systemHint(d.system === 'Anderes' ? (d.systemOther || 'Anderes') : d.system);
      show(els.systemOtherWrap, d.system === 'Anderes');
      if (kind) setNote(els.systemNote, kind === 'check' ? 'warn' : 'info', systemNoteText(kind, d.system));
      show(els.systemNote, !!kind);
      show(els.sys, kind === 'check');
      els.sysText.textContent = 'Systemanbindung: technische Prüfung in der Analyse';

      // Jahresabschluss & Förderung
      show(els.jaWrap, d.annual === 'plusfix');
      show(els.stbNote, d.annual === 'stb');
      var f = fundingFor(d.state);
      if (f) setNote(els.stateNote, 'fund', fundingText(f));
      show(els.stateNote, !!f);

      els.result.classList.toggle('result--invalid', r.status === 'invalid');
      els.cta.setAttribute('aria-disabled', String(r.status === 'invalid'));
      els.amount.classList.toggle('result__amount--text', r.status === 'individual');
      show(els.stbRow, d.annual === 'stb' && r.status !== 'invalid');

      if (r.status === 'invalid') {
        els.label.textContent = 'Dein monatlicher Preis';
        els.amount.textContent = '–';
        show(els.unit, false); show(els.from, false);
        els.msg.textContent = 'Bitte prüfe deine Eingaben, um den Preis zu berechnen.';
        show(els.msg, true); show(els.lines, false); show(els.quota, false); show(els.yearBox, false);
        last = { value: NaN };
        host._calc = null;
        return;
      }

      var n = r.additionalChannels;
      els.extraLabel.textContent = n === 0 ? 'Keine weiteren Kanäle' : (n + (n === 1 ? ' weiterer Kanal' : ' weitere Kanäle') + ' × ' + eur(PRICING.perChannel));
      els.extra.textContent = eur(r.extraCost);
      els.orLabel.textContent = r.orderCost ? 'Bestellstaffel bis ' + fmt.format(r.orderLimit) + ' Bestellungen' : 'Bestellungen bis ' + fmt.format(PRICING.includedOrders) + ' inklusive';
      els.or.textContent = eur(r.orderCost);
      els.rcLabel.textContent = r.receiptCost ? 'Belegpaket bis ' + fmt.format(r.receiptLimit) + ' Belege' : 'Belege bis 500 inklusive';
      els.rc.textContent = eur(r.receiptCost);
      show(els.jaRow, !!r.ja);
      if (r.ja) { els.jaLabel.textContent = 'Jahresabschluss ' + r.ja.name; els.jaVal.textContent = (r.ja.from ? 'ab ' : '') + eur(r.ja.monthly); }
      show(els.lines, true); show(els.quota, true);

      // Quotas
      var overO = r.orders > PRICING.maxOrders;
      els.quotaText.textContent = fmt.format(r.orders) + ' von ' + fmt.format(r.orderLimit) + (overO ? ' · über 25.000' : '');
      $('[data-r-q-orders]', host).classList.toggle('quota--over', overO);
      els.bar.style.width = (overO ? 100 : Math.max(2, Math.min(100, (r.orders / r.orderLimit) * 100))) + '%';
      els.rcQuota.textContent = fmt.format(r.receipts) + ' von ' + fmt.format(r.receiptLimit);
      els.rcBar.style.width = Math.max(2, Math.min(100, (r.receipts / r.receiptLimit) * 100)) + '%';

      if (r.status === 'individual') {
        els.label.textContent = 'Dein Ergebnis';
        els.amount.textContent = 'Individuelles Angebot';
        show(els.unit, false); show(els.from, false);
        els.msg.textContent = 'Ab 25.001 Bestellungen im Monat verhandeln wir den Preis individuell. Wir erstellen dir auf Grundlage einer kostenlosen Unternehmensanalyse ein individuelles Angebot – inklusive Förder-Check.';
        show(els.msg, true); show(els.totalRow, false); show(els.yearBox, false);
        last = { value: NaN };
      } else {
        els.label.textContent = 'Dein monatlicher Preis';
        show(els.unit, true); show(els.msg, false); show(els.totalRow, true); show(els.from, r.from);
        animateNumber(els.amount, last.value, r.monthly);
        els.total.textContent = (r.from ? 'ab ' : '') + eur(r.monthly);
        last = { value: r.monthly };

        // 12-Monats-Balken
        show(els.yearBox, true);
        els.year.textContent = (r.from ? 'ab ' : '') + eur(r.total);
        var parts = { base: r.base, ch: r.extraCost, or: r.orderCost, rc: r.receiptCost, ja: r.jaCost };
        els.segs.forEach(function (sg) { var k = sg.getAttribute('data-seg'); sg.style.width = (parts[k] / r.monthly) * 100 + '%'; });
        show(els.legJa, !!r.ja);
        var fd = r.funding;
        show(els.fundLines, !!fd); show(els.legFund, !!fd); show(els.fundHint, !fd);
        els.fundOverlay.style.width = fd ? (fd.rate * 100) + '%' : '0%';
        if (fd) {
          var pre = r.from ? 'ab ' : '';
          els.fundRate.textContent = '(' + Math.round(fd.rate * 100) + ' %, ' + fd.name + ')';
          els.fund.textContent = '−' + pre + eur(r.fundingAmount);
          els.own.textContent = pre + eur(r.ownShare);
          els.ownM.textContent = pre + eur(r.ownMonthly);
        }
      }
      host._calc = { data: d, result: r };
    }

    form.addEventListener('input', function (e) {
      if (e.target === els.range) els.orders.value = els.range.value;
      if (e.target === els.rcRange) els.receipts.value = els.rcRange.value;
      render();
    });
    form.addEventListener('change', render);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    $$('[data-step]', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = parseIntStrict(els.other.value); if (isNaN(v)) v = 0;
        v = Math.max(0, Math.min(PRICING.maxOther, v + Number(b.getAttribute('data-step'))));
        els.other.value = v; render();
      });
    });
    els.cta.addEventListener('click', function (e) {
      if (els.cta.getAttribute('aria-disabled') === 'true') { e.preventDefault(); var inv = $('[aria-invalid="true"]', host); (inv || els.orders).focus(); return; }
      var c = host._calc; if (!c) return;
      state.prefill = {
        source: 'calc', primary: c.data.primary, primaryOther: c.data.primaryOther, extras: c.data.extras,
        otherCount: c.data.otherCount, orders: c.result.orders, receipts: c.result.receipts, system: c.data.system, systemOther: c.data.systemOther,
        notes: c.data.notes, annual: c.data.annual, ja: c.data.ja, state: c.data.state
      };
      state.prefillApplied = false;
    });
    render();
  }
  $$('[data-calc]').forEach(mountCalc);

  /* ---------------- Accelerator: Shop-Filter ---------------- */
  var shopFilter = $('[data-shop-filter]');
  if (shopFilter) {
    var shops = $$('[data-shops] .shop');
    shopFilter.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]'); if (!b) return;
      var f = b.getAttribute('data-f'), count = 0;
      $$('button', shopFilter).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      shops.forEach(function (s) {
        var on = f === 'all' || (' ' + s.getAttribute('data-channels') + ' ').indexOf(' ' + f + ' ') > -1;
        s.hidden = !on; if (on) { count++; s.classList.add('in'); }
      });
      $('[data-shop-status]').textContent = count + (count === 1 ? ' Shop' : ' Shops') + ' angezeigt';
    });
  }

  /* ---------------- Forms ---------------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var URL_RE = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(:\d+)?(\/\S*)?$/i;

  function initForm(kind, rules, buildPayload, onSuccess, mailtoBuilder) {
    var form = $('form[data-form="' + kind + '"]');
    var pre = kind === 'analyse' ? 'a' : 'k';
    var summary = $('[data-' + pre + '-summary]'), summaryList = $('[data-' + pre + '-summary-list]');
    var failed = $('[data-' + pre + '-failed]'), offline = $('[data-' + pre + '-offline]');
    var success = $('[data-' + pre + '-success]');
    var status = $('[data-' + pre + '-status]');
    var btn = $('[data-submit]', form), btnLabel = $('[data-submit-label]', form);
    var btnText = btnLabel.textContent;
    var touched = {};

    function validate(only) {
      var errs = [];
      rules.forEach(function (r) {
        if (only && r.id !== only) return;
        var el = document.getElementById(r.id);
        var msg = r.check(el);
        setFieldError(el, document.getElementById(r.id + '-err'), msg);
        if (msg) errs.push({ id: r.id, label: r.label, msg: msg });
      });
      return errs;
    }
    rules.forEach(function (r) {
      var el = document.getElementById(r.id);
      el.addEventListener('blur', function () { touched[r.id] = true; validate(r.id); });
      el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', function () { if (touched[r.id] || el.getAttribute('aria-invalid')) validate(r.id); });
    });

    function hideAlerts() { [summary, failed, offline, success].forEach(function (a) { show(a, false); }); }
    function setSending(on) {
      form.classList.toggle('is-sending', on);
      form.setAttribute('aria-busy', String(on));
      btn.disabled = on;
      btnLabel.textContent = on ? 'Wird übertragen …' : btnText;
      status.textContent = on ? 'Deine Angaben werden übertragen.' : '';
    }
    function focusAlert(a) { show(a, true); a.focus({ preventScroll: true }); a.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      hideAlerts();
      rules.forEach(function (r) { touched[r.id] = true; });
      var errs = validate();
      if (errs.length) {
        summaryList.innerHTML = '';
        errs.forEach(function (er) {
          var li = document.createElement('li');
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'linkbtn';
          b.textContent = er.label + ': ' + er.msg;
          b.addEventListener('click', function () { document.getElementById(er.id).focus(); });
          li.appendChild(b); summaryList.appendChild(li);
        });
        focusAlert(summary);
        return;
      }
      var hp = $('input[name="botcheck"]', form);
      if (hp && hp.value) return;
      var payload = buildPayload(form);
      $$('[data-mailto' + (kind === 'kontakt' ? '-k' : '') + ']').forEach(function (a) { a.setAttribute('href', mailtoBuilder(payload)); });
      setSending(true);
      send(payload).then(function (ok) {
        setSending(false);
        if (ok === 'offline') { focusAlert(offline); return; }
        if (ok) { onSuccess(form, payload, success); return; }
        focusAlert(failed);
      });
    });
    return { form: form, validate: validate };
  }

  function send(payload) {
    if (!CONFIG.formEndpoint || !CONFIG.formAccessKey) {
      return new Promise(function (res) { setTimeout(function () { res('offline'); }, 700); });
    }
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, CONFIG.requestTimeoutMs) : null;
    var body = Object.assign({}, payload);
    body.access_key = CONFIG.formAccessKey;
    body.from_name = CONFIG.formFromName;
    return fetch(CONFIG.formEndpoint, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body), signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        return res.ok && data.success !== false;
      });
    }).catch(function () { return false; }).then(function (ok) { if (timer) clearTimeout(timer); return ok; });
  }

  function req(msg) { return function (el) { return el.value.trim().length >= 2 ? '' : msg; }; }
  function emailCheck(el) {
    var v = el.value.trim();
    if (!v) return 'Bitte gib deine E-Mail-Adresse an.';
    return EMAIL_RE.test(v) ? '' : 'Bitte gib eine gültige E-Mail-Adresse an, z. B. name@firma.de.';
  }

  function mailto(subject, lines) {
    var body = lines.filter(Boolean).join('\n');
    return 'mailto:' + CONFIG.contactEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body.slice(0, 1800));
  }

  /* Analyse form */
  var aPrimary = $('#a-primary'), aSystem = $('#a-system'), aAnnual = $('#a-annual'), aJa = $('#a-ja'), aState = $('#a-state'), aAccel = $('#a-accel');
  var aExtras = $$('[data-a-extras] input');
  function aSyncPrimary() {
    var v = aPrimary.value;
    aExtras.forEach(function (i) { var same = i.value === v; i.disabled = same; if (same) i.checked = false; });
    show($('[data-a-primary-other]'), v === 'Anderer');
    show($('[data-a-ja]'), aAnnual.value === 'plusfix');
  }
  function aCalc() {
    var other = parseIntStrict($('#a-otherCount').value || '0');
    var extras = aExtras.filter(function (i) { return i.checked && !i.disabled; }).length;
    var add = isNaN(other) || other < 0 || other > PRICING.maxOther ? NaN : extras + other;
    var annual = aAnnual.value === 'plusfix' && !aJa.value ? 'none' : aAnnual.value;
    return calculatePrice({ additionalChannels: add, orders: $('#a-orders').value, receipts: $('#a-receipts').value, receiptsOptional: true, annual: annual, jaPackage: aJa.value, state: aState.value });
  }
  function aIndication() {
    var r = aCalc();
    var box = $('[data-a-indication]');
    if (r.status === 'invalid' || !aPrimary.value) { show(box, false); return r; }
    show(box, true);
    var priceEl = $('[data-a-indication-price]'), txt = $('[data-a-indication-text]');
    if (r.status === 'ok') {
      var pre = r.from ? 'ab ' : '';
      priceEl.textContent = pre + eur(r.monthly);
      var t = 'netto / Monat · ' + r.channels + (r.channels === 1 ? ' Kanal' : ' Kanäle') + ', ' + fmt.format(r.orders) + ' Bestellungen' +
        (r.receiptsMissing ? '' : ', ' + fmt.format(r.receipts) + ' Belege') + (r.ja ? ', Jahresabschluss ' + r.ja.name : '') + '. ';
      t += '12 Monate: ' + pre + eur(r.total) + '.';
      if (r.funding) t += ' Mit ' + Math.round(r.funding.rate * 100) + ' % Förderung (' + r.funding.name + '): Eigenanteil ' + pre + eur(r.ownShare) + '.';
      if (aAnnual.value === 'stb') t += ' Steuerberater nach StBVV zzgl.';
      txt.textContent = t + ' Vorläufige Orientierung – verbindlich ist dein Angebot.';
    } else {
      priceEl.textContent = 'Individuelles Angebot';
      txt.textContent = 'Über 25.000 Bestellungen im Monat: Wir verhandeln dein Angebot nach der Analyse. Orientierung: ' + eur(PRICING.base) + ' Grundgebühr' + (r.additionalChannels ? ' + ' + r.additionalChannels + ' × ' + eur(PRICING.perChannel) + ' Kanalzuschlag' : '') + ' – kein abschließender Gesamtpreis.';
    }
    return r;
  }
  ['change', 'input'].forEach(function (ev) {
    $('form[data-form="analyse"]').addEventListener(ev, function () { aSyncPrimary(); show($('[data-a-system-other]'), aSystem.value === 'Anderes'); aIndication(); });
  });

  function applyPrefill() {
    var pf = state.prefill;
    if (!pf || state.prefillApplied) return;
    state.prefillApplied = true;
    if (pf.source === 'accel') {
      aAccel.checked = true;
      $('[data-prefill-text]').textContent = 'Interesse am Accelerator-Programm ist vorgemerkt. Ergänze einfach deine Eckdaten.';
      show($('[data-prefill]'), true);
      aSyncPrimary(); aIndication();
      return;
    }
    aPrimary.value = pf.primary || '';
    if (pf.source === 'calc') {
      $('#a-primaryOther').value = pf.primaryOther || '';
      aSyncPrimary();
      aExtras.forEach(function (i) { i.checked = (pf.extras || []).indexOf(i.value) > -1 && !i.disabled; });
      $('#a-otherCount').value = pf.otherCount || 0;
      $('#a-orders').value = pf.orders;
      $('#a-receipts').value = pf.receipts;
      aSystem.value = pf.system || '';
      $('#a-systemOther').value = pf.systemOther || '';
      aAnnual.value = pf.annual || 'none';
      aJa.value = pf.ja || '';
      aState.value = pf.state || '';
      if (pf.notes && !$('#a-notes').value) $('#a-notes').value = pf.notes;
      aSyncPrimary();
      var add = (pf.extras || []).length + (pf.otherCount || 0);
      var parts = [(pf.primary === 'Anderer' ? (pf.primaryOther || 'Anderer Kanal') : pf.primary) + (add ? ' + ' + add + (add === 1 ? ' weiterer Kanal' : ' weitere Kanäle') : ''),
        fmt.format(pf.orders) + ' Bestellungen', fmt.format(pf.receipts) + ' Belege / Monat'];
      if (pf.system) parts.push(pf.system === 'Anderes' ? (pf.systemOther || 'anderes System') : pf.system === 'Keins' ? 'noch kein System' : pf.system === 'sevDesk' ? 'sevdesk' : pf.system);
      if (pf.annual === 'plusfix' && pf.ja) parts.push('Jahresabschluss ' + (jaPackage(pf.ja) || {}).name);
      if (pf.annual === 'stb') parts.push('mit Steuerberater (StBVV)');
      if (pf.state) parts.push(STATES[pf.state][0]);
      $('[data-prefill-text]').textContent = parts.join(' · ') + '. Du kannst alles anpassen.';
      show($('[data-prefill]'), true);
    } else {
      aSyncPrimary();
      show($('[data-prefill]'), false);
    }
    show($('[data-a-system-other]'), aSystem.value === 'Anderes');
    aIndication();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-prefill-accel]');
    if (a) { state.prefill = { source: 'accel' }; state.prefillApplied = false; }
  }, true);
  $('[data-prefill-clear]').addEventListener('click', function () {
    aPrimary.value = ''; aExtras.forEach(function (i) { i.checked = false; });
    $('#a-otherCount').value = 0; $('#a-orders').value = ''; $('#a-receipts').value = ''; aSystem.value = ''; $('#a-systemOther').value = ''; $('#a-primaryOther').value = ''; $('#a-notes').value = '';
    aAnnual.value = 'none'; aJa.value = ''; aState.value = ''; aAccel.checked = false;
    aSyncPrimary(); show($('[data-a-system-other]'), false); aIndication();
    show($('[data-prefill]'), false); state.prefill = null;
    $('#a-company').focus();
  });

  initForm('analyse', [
    { id: 'a-company', label: 'Unternehmensname', check: req('Bitte gib den Namen deines Unternehmens an.') },
    { id: 'a-name', label: 'Ansprechpartner', check: req('Bitte gib einen Ansprechpartner an.') },
    { id: 'a-email', label: 'E-Mail-Adresse', check: emailCheck },
    { id: 'a-website', label: 'Website', check: function (el) { var v = el.value.trim(); return !v || URL_RE.test(v) ? '' : 'Bitte gib eine gültige Webadresse an, z. B. www.dein-shop.de.'; } },
    { id: 'a-primary', label: 'Primärer Verkaufskanal', check: function (el) { return el.value ? '' : 'Bitte wähle deinen primären Verkaufskanal.'; } },
    { id: 'a-orders', label: 'Monatliche Bestellungen', check: function (el) {
      var r = calculatePrice({ additionalChannels: 0, orders: el.value, receipts: 0 }); return r.errors && r.errors.orders || ''; } },
    { id: 'a-receipts', label: 'Belege pro Monat', check: function (el) {
      if (el.value.trim() === '') return ''; var r = calculatePrice({ additionalChannels: 0, orders: 0, receipts: el.value }); return r.errors && r.errors.receipts || ''; } },
    { id: 'a-otherCount', label: 'Sonstige Kanäle', check: function (el) {
      var v = el.value.trim() === '' ? 0 : parseIntStrict(el.value); return !isNaN(v) && v >= 0 && v <= PRICING.maxOther ? '' : 'Bitte gib eine ganze Zahl zwischen 0 und ' + PRICING.maxOther + ' ein.'; } },
    { id: 'a-system', label: 'Buchhaltungssystem', check: function (el) { return el.value ? '' : 'Bitte wähle dein aktuelles Buchhaltungssystem.'; } },
    { id: 'a-consent', label: 'Datenschutz', check: function (el) { return el.checked ? '' : 'Bitte bestätige die Datenschutzhinweise.'; } }
  ], function (form) {
    var extras = aExtras.filter(function (i) { return i.checked && !i.disabled; }).map(function (i) { return i.value; });
    var r = aIndication();
    var sys = aSystem.value === 'Anderes' ? 'Anderes: ' + $('#a-systemOther').value.trim() : aSystem.value;
    var pkg = jaPackage(aJa.value);
    var st = STATES[aState.value];
    var annualTxt = aAnnual.value === 'plusfix' ? 'PlusFix Jahresabschlussservice' + (pkg ? ' – ' + pkg.name + ' (' + pkg.range + ')' : ' – Jahreseinnahmen offen') : aAnnual.value === 'stb' ? 'Mit Steuerberater (StBVV)' : 'Nicht benötigt / eigene Kanzlei';
    return {
      subject: 'EcomFix – Anfrage kostenlose Unternehmensanalyse',
      form: 'analyse',
      company: $('#a-company').value.trim(), name: $('#a-name').value.trim(), email: $('#a-email').value.trim(),
      website: $('#a-website').value.trim(),
      primary_channel: aPrimary.value === 'Anderer' ? 'Anderer: ' + $('#a-primaryOther').value.trim() : aPrimary.value,
      additional_channels: extras.join(', '), other_channel_count: parseIntStrict($('#a-otherCount').value) || 0,
      monthly_orders: parseIntStrict($('#a-orders').value),
      monthly_receipts: $('#a-receipts').value.trim() === '' ? '' : parseIntStrict($('#a-receipts').value),
      accounting_system: sys, annual_accounts: annualTxt,
      federal_state: st ? st[0] : '', funding_rate: st ? Math.round(FUNDING[st[1]] * 100) + ' %' : '',
      accelerator_interest: aAccel.checked ? 'ja' : 'nein',
      requirements: $('#a-notes').value.trim(),
      price_indication: r.status === 'ok' ? (r.from ? 'ab ' : '') + eur(r.monthly) + ' netto/Monat, 12 Monate ' + eur(r.total) + (r.funding ? ', Eigenanteil nach Förderung ' + eur(r.ownShare) : '') : r.status === 'individual' ? 'Individuelles Angebot' : '',
      submitted_at: new Date().toISOString()
    };
  }, function (form, payload) {
    var ref = 'EF-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    $('[data-confirm-ref]').textContent = 'Referenz: ' + ref;
    form.reset(); show($('[data-prefill]'), false); state.prefill = null; aSyncPrimary(); aIndication();
    state.confirmed = true;
    location.hash = '#bestaetigung';
  }, function (p) {
    return mailto(p.subject, [
      'Unternehmen: ' + p.company, 'Ansprechpartner: ' + p.name, 'E-Mail: ' + p.email, p.website && 'Website: ' + p.website,
      'Primärer Kanal: ' + p.primary_channel, 'Weitere Kanäle: ' + (p.additional_channels || '–') + (p.other_channel_count ? ' + ' + p.other_channel_count + ' sonstige' : ''),
      'Bestellungen/Monat: ' + p.monthly_orders, p.monthly_receipts !== '' && 'Belege/Monat: ' + p.monthly_receipts,
      'Buchhaltungssystem: ' + p.accounting_system, 'Jahresabschluss: ' + p.annual_accounts,
      p.federal_state && 'Bundesland: ' + p.federal_state + ' (Förderung bis ' + p.funding_rate + ')',
      'Interesse Accelerator: ' + p.accelerator_interest,
      p.price_indication && 'Preisindikation: ' + p.price_indication, p.requirements && ('\nAnforderungen:\n' + p.requirements)
    ]);
  });

  initForm('kontakt', [
    { id: 'k-name', label: 'Name', check: req('Bitte gib deinen Namen an.') },
    { id: 'k-email', label: 'E-Mail-Adresse', check: emailCheck },
    { id: 'k-msg', label: 'Nachricht', check: function (el) { return el.value.trim().length >= 10 ? '' : 'Bitte schreib uns eine kurze Nachricht (mindestens 10 Zeichen).'; } },
    { id: 'k-consent', label: 'Datenschutz', check: function (el) { return el.checked ? '' : 'Bitte bestätige die Datenschutzhinweise.'; } }
  ], function () {
    return { subject: 'EcomFix – Kontaktanfrage', form: 'kontakt', name: $('#k-name').value.trim(), company: $('#k-company').value.trim(), email: $('#k-email').value.trim(), message: $('#k-msg').value.trim(), submitted_at: new Date().toISOString() };
  }, function (form, payload, success) {
    form.reset(); show(success, true); success.focus();
  }, function (p) {
    return mailto(p.subject, ['Name: ' + p.name, p.company && 'Unternehmen: ' + p.company, 'E-Mail: ' + p.email, '', p.message]);
  });

  /* Contact details */
  $$('[data-contact-mail]').forEach(function (a) { a.setAttribute('href', 'mailto:' + CONFIG.contactEmail); });
  $$('[data-contact-mail-text]').forEach(function (s) { s.textContent = CONFIG.contactEmail; });
  $$('[data-contact-phone-text]').forEach(function (s) { s.textContent = CONFIG.contactPhone; });
  $$('[data-mailto], [data-mailto-k]').forEach(function (a) { a.setAttribute('href', 'mailto:' + CONFIG.contactEmail); });
  $$('[data-year]').forEach(function (s) { s.textContent = Math.max(2027, new Date().getFullYear()); });

  /* FAQ: open one at a time per group is not enforced – users may compare answers */

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  route(true);
  window.addEventListener('load', function () {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id || pageIds.indexOf(id) > -1) { root.style.scrollBehavior = 'auto'; window.scrollTo(0, 0); root.style.scrollBehavior = ''; }
  });
})();
