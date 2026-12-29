# EcomFix Designsystem & Seiten-Leitfaden

Stand: Januar 2027 · PlusFix GmbH · gilt für alle Seiten von EcomFix by PlusFix

## 0. So nutzt du diese Datei

Diese Datei ist die einzige Vorlage, die eine neue Seite braucht, damit sie aussieht und funktioniert wie die EcomFix-Website.

- **Mit einer KI (Copilot, Agent, Website-Builder):** Datei anhängen und schreiben: *„Baue die Seite [Thema] streng nach diesem Designsystem. Nutze das CSS aus Anhang A unverändert, die Komponenten aus Kapitel 6 und halte die Regeln aus Kapitel 8–11 ein.“*
- **Mit einer Agentur oder einem Entwickler:** Kapitel 2 (Fakten), 6 (Komponenten) und Anhang A (CSS) sind verbindlich. Neue Komponenten nur aus den Tokens in Kapitel 3–5 ableiten.
- **Grundsatz:** Erst vorhandene Bausteine kombinieren, dann erst etwas Neues gestalten. Keine neuen Farben, Schriften, Schatten oder Radien.

---

## 1. Marke & Tonalität

| Thema | Regel |
|---|---|
| Name | „EcomFix“ (ein Wort, großes E und F), Absender „EcomFix by PlusFix“ |
| Ansprache | Du-Form, freundlich, sachlich, kurze Sätze. Keine Ausrufezeichen-Kaskaden, kein Marketing-Superlativ ohne Beleg |
| Zielgruppe | Onlinehändler (Amazon, eBay, Shopify u. a.), ausschließlich Unternehmer (B2B, § 14 BGB) |
| Kernversprechen | Buchhaltung für E-Commerce: Abrechnungen, Zahlungen und Belege automatisch abgestimmt – mit festem Monatspreis |
| Zahlen | Immer deutsch formatiert: 1.500, 29,90 €, „netto“ dazuschreiben. Geschütztes Leerzeichen zwischen Zahl und € (`29,90&nbsp;€`) |
| Ehrlichkeit | Nur Aussagen, die belegbar sind. Keine erfundenen Kundenstimmen, Bewertungen, Siegel oder Kennzahlen |
| Förderung | Immer mit Sternchen und Hinweis: „bis zu 50 % (alte Bundesländer) bzw. 80 % (neue Bundesländer), nach Prüfung und Bewilligung“ |

---

## 2. Verbindliche Fakten (Single Source of Truth)

Diese Werte müssen auf jeder Seite identisch sein. Ändert sich etwas, zuerst hier ändern.

### Preise (alle netto zzgl. USt., Vertragslaufzeit 12 Monate)

| Baustein | Preis |
|---|---|
| Grundpreis | **159 € / Monat** inkl. 1 Verkaufskanal, bis 2.500 Bestellungen, 500 Belege |
| Jeder weitere Verkaufskanal | **+29,90 € / Monat** |
| Bestellungen 2.501 – 5.000 | +4,90 € |
| Bestellungen 5.001 – 10.000 | +9,90 € |
| je weitere 5.000 Bestellungen | +4,90 € (10.001–15.000: 14,80 € · bis 20.000: 19,70 € · bis 25.000: 24,60 €) |
| ab 25.001 Bestellungen | individuelles Angebot |
| Belege 501 – 1.000 | +24,90 € |
| Belege 1.001 – 1.500 | +49,90 € |
| je weitere 500 Belege | +25 € |
| Förderung | bis 50 % (alte Bundesländer inkl. Berlin) / bis 80 % (neue Bundesländer) der Gesamtkosten |
| Steuerberater des Kunden | Jahresabschluss nach StBVV, nicht im EcomFix-Preis |

### PlusFix Jahresabschlussservice

| Paket | Jahreseinnahmen netto | Monatlich | Jährlich |
|---|---|---|---|
| Lite | 0 – 10.000 € | 19 € | 228 € |
| Startup | 10.001 – 25.000 € | 29 € | 348 € |
| Basic | 25.001 – 100.000 € | 59 € | 708 € |
| Plus | 100.001 – 250.000 € | 99 € | 1.188 € |
| Premium | 250.001 – 500.000 € | 149 € | 1.788 € |
| Scale | 500.001 – 750.000 € | 199 € | 2.388 € |
| Enterprise | 750.001 – 1.500.000 € | 299 € | 3.588 € |
| Platinum | über 1.500.000 € | ab 399 € | ab 4.788 € |

### Unternehmensdaten (Impressum)

| Feld | Wert |
|---|---|
| Firma | PlusFix GmbH |
| Anschrift | Rosenthaler Straße 72A, 10119 Berlin |
| Geschäftsführer | David Städter |
| Kontakt | info@plusfix.de · +49 30 75438299 |
| Register | Amtsgericht Potsdam, HRB 40448 P |
| USt-IdNr. | DE456916909 |
| Berufshaftpflicht | Hiscox SA, Niederlassung für Deutschland, Bernhard-Wicki-Str. 3, 80636 München · Vermögensschadenhaftpflicht 1 Mio. € |
| Hoster | STRATO GmbH, Otto-Ostrowski-Straße 7, 10249 Berlin |
| Formulardienst | Web3Forms (`https://api.web3forms.com/submit`) |

### Schnittstellen (Wortlaut)

- Verkaufskanäle: Amazon, eBay, Shopify, Kaufland, OTTO, WooCommerce, Etsy
- Zahlungsanbieter: PayPal, Stripe, Klarna, Adyen, Mollie, GoCardless
- Buchhaltungssysteme: DATEV, Lexware (ohne „Office“), sevdesk, Agenda
- Markennamen immer in Originalschreibweise. Logos nur als offizielle Dateien der Hersteller und mit Markenhinweis im Impressum.

---

## 3. Farben

Alle Farben stehen als CSS-Variablen in `:root` (Anhang A). Nie Hex-Werte direkt in neue Komponenten schreiben.

| Token | Hex | Einsatz |
|---|---|---|
| `--cyan` | #15B6E8 | Markenfarbe: Primär-Buttons (mit dunkler Schrift!), Akzentlinien, Icons auf Dunkel |
| `--cyan-50` / `-100` / `-200` | #EEF9FE / #D3F0FB / #A8E2F7 | Icon-Boxen, Info-Hinweise, Auswahlzustände |
| `--teal` | #08799F | Links, Eyebrows, Akzentwort in H1 (Kontrast AA auf Weiß) |
| `--teal-dark` | #065E7C | Hover von Links, Text auf Cyan-Flächen |
| `--ink` | #333333 | Fließtext, Überschriften, Dark-Buttons |
| `--ink-2` / `--muted` | #4B5257 / #5A6368 | Lead-Text / Sekundärtext |
| `--line` / `--line-soft` | #DCE3E6 / #E8EEF0 | Rahmen, Trennlinien |
| `--bg` / `--bg-soft` | #FFFFFF / #F2F5F6 | Seiten- und Abschnittshintergrund (abwechselnd) |
| `--dark` / `--dark-2` | #2B2F32 / #33383B | Footer, Trust-Sektion, CTA-Band, Grundpreis-Karte |
| `--focus` | #FFBF47 | Fokusring (immer mit dunklem Außenring) |
| `--warn-bg` / `--warn-ink` | #FFF6E3 / #6B4A00 | **Förderung** (gelb hervorgehoben), Hinweise |
| `--success` / `--error` | #0F6B46 / #A51D2D | Status-Pills, Formularfehler |

Regeln:
- Cyan nie als Textfarbe auf Weiß (Kontrast zu gering) – dafür `--teal`.
- Förderung ist das einzige Element in Gelb/Orange. So bleibt sie überall sofort erkennbar.
- Pro Bildschirmhöhe höchstens ein Primär-Button (Cyan).

---

## 4. Typografie

- Schrift: Systemschrift-Stack (`--font`) – keine Webfonts laden (Ladezeit, DSGVO).
- Fließtext 17 px mobil / 18 px ab 900 px, Zeilenhöhe 1,65.
- Überschriften fett (750), enges Tracking (-0,02 em), fluide Größen per `clamp()`:
  - H1 32–56 px (`-0.03em`), H2 26–40 px, H3 20–24 px.
- **Genau eine H1 pro Seite.** Hierarchie H1 → H2 → H3 ohne Sprünge.
- Eyebrow (Dachzeile) über H2: `.eyebrow`, 13 px, Versalien, Teal, mit Cyan-Strich.
- Lead-Text unter H1/H2: `.lead`, max. 2–3 Zeilen, max. ca. 720 px breit.
- Zahlen in Tabellen/Preisen: `font-variant-numeric: tabular-nums`.

---

## 5. Layout, Raster & Abstände

| Element | Wert |
|---|---|
| Inhaltsbreite | `--maxw` 1.180 px + Seitenrand `--gutter` 20–40 px (`.wrap`) |
| Abschnittsabstand | `.section` 64–112 px oben/unten · `.section--tight` 48–80 px |
| Abschnittswechsel | weiß und `.section--soft` (#F2F5F6) abwechseln; max. ein dunkler Abschnitt pro Seite plus Footer |
| Raster | `.grid` + `.g-2` / `.g-3` / `.g-4`, Abstand 20 px; ab 1.000 px → 2 Spalten, ab 640 px → 1 Spalte |
| Radien | `--radius-lg` 24 px (Bänder, große Karten) · `--radius` 16 px (Karten) · `--radius-sm` 10 px (kleine Elemente) · 999 px (Pills, Chips) |
| Schatten | `--shadow-xs` Standard-Karte · `--shadow` Hover · `--shadow-lg` nur Hero-Visual |
| Breakpoints | 390 (Mobil-Test), 640, 860/900, 1.000, 1.180, 1.440 (Desktop-Test) |
| Touch-Ziele | mind. 44 × 44 px (Buttons 52 px, kleine Buttons 42 px) |

---

## 6. Komponenten (HTML-Bausteine)

Icons kommen aus dem Sprite in Anhang C: `<svg class="ico" aria-hidden="true"><use href="#i-check"/></svg>`. Verfügbar: alert, arrow, building, calc, calendar, card, cart, chat, check, clock, euro, file, flow, folder, globe, handshake, info, layers, list, lock, loop, mail, menu, percent, phone, plug, plus, receipt, rocket, scale, search, section, shield, sparkle, store, tag, trend, user, users, x.

Alle Bausteine stehen immer innerhalb von `<section class="section"><div class="wrap">…</div></section>` – sonst fehlen Seitenrand und Maximalbreite.

Einblend-Animation: `.reveal` wirkt nur, wenn ein kleines Skript `<html>` die Klassen `js motion` gibt und sichtbare Elemente per IntersectionObserver mit `.in` markiert. Ohne Skript bleibt alles sichtbar.

### 6.1 Seitenkopf (Unterseite) mit Brotkrumen

```html
<div class="subhero">
  <div class="wrap">
    <ol class="crumbs" aria-label="Brotkrumen">
      <li><a href="/">Start</a></li>
      <li aria-current="page">Seitentitel</li>
    </ol>
    <span class="eyebrow">Dachzeile</span>
    <h1>Klare Nutzenaussage in einem Satz</h1>
    <p class="lead">Ein bis zwei Sätze, was der Besucher hier bekommt.</p>
    <div class="btn-row">
      <a class="btn btn--primary" href="/analyse">Kostenlose Analyse starten <svg class="ico arr" aria-hidden="true"><use href="#i-arrow"/></svg></a>
      <a class="btn btn--ghost" href="/preise">Preise ansehen</a>
    </div>
  </div>
</div>
```

### 6.2 Abschnitt mit Überschrift und Kartenraster

```html
<section class="section section--soft" aria-labelledby="h-vorteile">
  <div class="wrap">
    <div class="section-head reveal">            <!-- zentriert: section-head section-head--center -->
      <span class="eyebrow">Vorteile</span>
      <h2 id="h-vorteile">Überschrift mit Nutzen</h2>
      <p>Kurzer erklärender Absatz.</p>
    </div>
    <div class="grid g-3">
      <article class="card card--hover reveal">
        <span class="ic-box"><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg></span>
        <h3>Kartentitel</h3>
        <p>Ein bis drei Sätze Beschreibung.</p>
      </article>
      <!-- weitere Karten -->
    </div>
  </div>
</section>
```

### 6.3 Buttons

| Klasse | Einsatz |
|---|---|
| `.btn .btn--primary` | Hauptaktion (Cyan, dunkle Schrift) – „Kostenlose Analyse starten“ |
| `.btn .btn--dark` | Zweitwichtigste Aktion auf hellem Grund |
| `.btn .btn--ghost` | Nebenaktion („Preise ansehen“) |
| `.btn--sm` / `.btn--block` | kleiner / volle Breite (mobil in Formularen) |
| `.btn-row` | Gruppe mit 12 px Abstand, bricht um |

Button-Texte sind Verben mit Ergebnis („Analyse starten“, „Angebot anfordern“), nie „Hier klicken“. Pfeil-Icon `arr` nur bei Weiterleitung.

### 6.4 Status-Pills & Hinweise

```html
<span class="pill pill--ok">Standard</span>
<span class="pill pill--check">Nach technischer Prüfung</span>
<span class="pill pill--info">Neu</span>

<p class="note"><svg class="ico" aria-hidden="true"><use href="#i-info"/></svg> Info-Hinweis in Cyan.</p>
<p class="note note--warn"><svg class="ico" aria-hidden="true"><use href="#i-info"/></svg> Förderhinweis in Gelb.</p>
```

### 6.5 Aktions-Banner (z. B. Accelerator-Vorteil)

```html
<aside class="accel-banner reveal" aria-label="Accelerator-Preisvorteil">
  <span class="accel-banner__ic" aria-hidden="true"><svg class="ico"><use href="#i-rocket"/></svg></span>
  <div class="accel-banner__txt">
    <span class="accel-banner__eyebrow">Accelerator-Vorteil</span>
    <p><b>Kernaussage fett</b> – Ergänzung normal.</p>
    <span class="accel-banner__fine">Kleingedrucktes / Bedingung.</span>
  </div>
  <a class="btn btn--primary btn--sm" href="/analyse">Aktion <svg class="ico arr" aria-hidden="true"><use href="#i-arrow"/></svg></a>
</aside>
```

### 6.6 CTA-Band (Seitenabschluss vor dem Footer)

```html
<section class="section section--tight" aria-label="Kostenlose Analyse">
  <div class="wrap">
    <div class="cta-band on-dark">
      <div>
        <h2>Bereit für eine saubere Buchhaltung?</h2>
        <p>Ein Satz zum nächsten Schritt.</p>
        <ul>
          <li><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg> Kostenlose Erstanalyse</li>
          <li><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg> Persönliches Gespräch</li>
          <li><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg> Förder-Check</li>
        </ul>
      </div>
      <div class="btn-row"><a class="btn btn--primary" href="/analyse">Jetzt starten</a></div>
    </div>
  </div>
</section>
```

### 6.7 FAQ (Akkordeon ohne JavaScript)

```html
<div class="faq">
  <details>
    <summary>Frage als vollständiger Satz?<span class="tog" aria-hidden="true"><svg class="ico"><use href="#i-plus"/></svg></span></summary>
    <div class="ans"><p>Antwort in 2–4 Sätzen.</p></div>
  </details>
</div>
```
FAQ-Inhalte, die sichtbar auf der Seite stehen, dürfen zusätzlich als `FAQPage`-JSON-LD ausgezeichnet werden – nur dann.

### 6.8 Formular mit Web3Forms

```html
<form novalidate action="https://api.web3forms.com/submit" method="POST">
  <input type="hidden" name="access_key" value="WEB3FORMS_ACCESS_KEY">
  <input type="hidden" name="subject" value="Neue Anfrage über ecomfix – [Seitenname]">
  <input type="hidden" name="from_name" value="EcomFix Website">
  <input type="checkbox" name="botcheck" class="sr-only" tabindex="-1" autocomplete="off">  <!-- Honeypot -->

  <div class="field">
    <label for="f-name">Name <span aria-hidden="true">*</span></label>
    <input class="input" id="f-name" name="name" autocomplete="name" required aria-describedby="f-name-err">
    <p class="field-error" id="f-name-err"></p>
  </div>
  <div class="field">
    <label for="f-email">E-Mail <span aria-hidden="true">*</span></label>
    <input class="input" id="f-email" name="email" type="email" autocomplete="email" required>
  </div>
  <div class="field">
    <label for="f-msg">Nachricht</label>
    <textarea class="textarea" id="f-msg" name="message" rows="5"></textarea>
  </div>
  <div class="field"><label class="check"><input type="checkbox" name="datenschutz" required>
    <span>Ich habe die <a href="/datenschutz">Datenschutzerklärung</a> gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage einverstanden.</span></label></div>
  <button class="btn btn--primary btn--block" type="submit">Anfrage senden</button>
</form>
```
Regeln: Nur abfragen, was gebraucht wird (Datensparsamkeit). Fehlermeldungen direkt am Feld, konkret („Bitte gib eine gültige E-Mail-Adresse an, z. B. name@firma.de.“). Nach dem Absenden eine sichtbare Bestätigung und eine Alternative (E-Mail/Telefon), falls der Versand scheitert. Der Access Key ist öffentlich nutzbar; er darf im Quelltext stehen, gehört aber nicht in Repos fremder Projekte.

### 6.9 Header & Footer

Header und Footer werden 1:1 aus der bestehenden Website übernommen (Markup in `ecomfix.html`):
- Header: sticky, weiß mit Blur, Logo links, Navigation (Leistungen · Schnittstellen · Preise · Accelerator · So funktioniert's · FAQ), rechts Primär-Button „Kostenlose Analyse“. Mobil: Menü-Button mit `aria-expanded`.
- Footer: dunkel (`--dark`), 5 Spalten (Marke + 4 Linkgruppen) → 2 → 1. Unten: „© 2027 PlusFix GmbH · EcomFix“ und „Alle Preise netto zzgl. gesetzlicher USt.“ Links auf Impressum, Datenschutz, AGB müssen von jeder Seite mit einem Klick erreichbar sein.

---

## 7. Seitenvorlage

```html
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Primäres Keyword – Nutzen | EcomFix by PlusFix</title>          <!-- 50–60 Zeichen, einzigartig -->
  <meta name="description" content="140–160 Zeichen, Nutzen + Handlungsaufforderung, einzigartig.">
  <meta name="robots" content="noindex, nofollow">                      <!-- Staging! Erst zum Livegang: index, follow -->
  <link rel="canonical" href="https://www.DOMAIN.de/seite/">              <!-- erst zum Livegang -->
  <meta property="og:title" content="…"><meta property="og:description" content="…">
  <meta property="og:type" content="website"><meta property="og:locale" content="de_DE">
  <meta name="theme-color" content="#15B6E8">
  <style>/* Anhang A vollständig einfügen */</style>
</head>
<body>
  <a class="skip" href="#main">Zum Inhalt springen</a>
  <!-- Icon-Sprite (Anhang C) -->
  <header class="header">…</header>
  <main id="main">
    <!-- 6.1 Subhero → 6.2 Abschnitte (weiß / soft abwechselnd) → 6.7 FAQ → 6.6 CTA-Band -->
  </main>
  <footer class="footer on-dark">…</footer>
</body>
</html>
```

Bewährte Reihenfolge einer Angebotsseite: Subhero (Nutzen + CTA) → Problem → Lösung/Leistung (Karten) → Ablauf → Preise/Beispiel → Förderhinweis → FAQ → CTA-Band.

---

## 8. UX- & Barrierefreiheitsregeln (WCAG 2.2 AA)

1. Kontrast Text ≥ 4,5 : 1, große Schrift/Icons ≥ 3 : 1. Cyan-Buttons immer mit dunkler Schrift.
2. Sichtbarer Fokus: gelber Ring + dunkler Außenring (bereits im CSS). Nie `outline: none` ohne Ersatz.
3. Alles per Tastatur bedienbar, logische Tab-Reihenfolge, Skip-Link am Seitenanfang.
4. Jedes Formularfeld hat ein sichtbares `<label>`; Fehler per `aria-invalid` und `aria-describedby`.
5. Icons dekorativ: `aria-hidden="true"`. Logos/Bilder mit sinnvollem Alternativtext.
6. Animationen nur dezent (`.reveal`) und bei `prefers-reduced-motion` aus.
7. Mobil zuerst prüfen (390 px): kein horizontales Scrollen, Tabellen werden zu Karten/Balken, Buttons volle Breite.
8. Eine Hauptaktion pro Abschnitt; Preise immer mit „netto“ und Bezugszeitraum.
9. Keine grauen „Deko-Buttons“, die wie klickbar aussehen, aber nichts tun.
10. Ladezeit: keine externen Fonts, Bilder als SVG oder komprimiertes WebP, Gesamtgewicht pro Seite < 500 KB anstreben.

---

## 9. SEO-Regeln

1. Jede URL hat einen **eigenen** Title (50–60 Zeichen), eine eigene Meta-Description (140–160 Zeichen) und **genau eine** H1.
2. Eine Seite = ein Suchintent = ein primäres Keyword (z. B. „Amazon Buchhaltung“, „E-Commerce Buchhaltung Förderung“). Keyword in Title, H1, erstem Absatz und URL.
3. Sprechende URLs, klein, mit Bindestrich: `/schnittstellen/amazon/`, `/preise/`.
4. Staging und Vorschau immer `noindex, nofollow`. Erst beim Livegang auf `index, follow` umstellen, Canonical setzen, `sitemap.xml` erzeugen und in `robots.txt` verlinken.
5. Canonical, Sitemap und robots.txt müssen zueinander passen (keine Canonical auf noindex-Seiten, keine noindex-URLs in der Sitemap).
6. Strukturierte Daten (JSON-LD) nur für sichtbare Inhalte: `Organization`, `Service`, `FAQPage`, `BreadcrumbList`. Keine erfundenen Bewertungen oder Preise.
7. Interne Verlinkung: jede neue Seite von mindestens zwei bestehenden Seiten verlinken (Navigation/Footer + Fließtext), beschreibende Linktexte.
8. Open-Graph-Titel/-Beschreibung pro Seite, Vorschaubild 1200 × 630 px.
9. Nach dem Livegang: Google Search Console verifizieren, Sitemap einreichen, Indexierung prüfen.
10. Testergebnisse immer dokumentieren als **bestanden / offen / nicht testbar**.

---

## 10. Rechtliches Pflichtprogramm

- **Impressum** (§ 5 DDG) mit allen Daten aus Kapitel 2 inkl. Registernummer HRB 40448 P, USt-IdNr. und Berufshaftpflicht (Hiscox).
- **Datenschutzerklärung** (Art. 13 DSGVO): Verantwortlicher, Hosting STRATO (AV-Vertrag), Server-Logfiles, Kontaktformular über Web3Forms (Drittlandübermittlung, Standardvertragsklauseln, Speicherdauer), Rechte der Betroffenen, Beschwerderecht. Stand-Datum angeben.
- **AGB** für B2B (nur Unternehmer nach § 14 BGB), 12 Monate Laufzeit, Kündigungsregeln widerspruchsfrei.
- **Cookies/Tracking:** Solange keine Cookies oder Tracker gesetzt werden, kein Banner. Sobald Analytics, Maps, YouTube, Pixel o. Ä. eingebunden werden: vorher Einwilligung (TDDDG § 25) über ein Consent-Tool und Datenschutzerklärung ergänzen.
- **Externe Inhalte:** keine Google Fonts, kein CDN ohne Prüfung, keine eingebetteten Fremdinhalte ohne Zwei-Klick-Lösung.
- **Marken:** Fremde Logos nur in Originalform, Hinweis „Marken sind Eigentum der jeweiligen Inhaber“ im Impressum.
- **Förderung:** immer als „möglich“ bzw. „bis zu“ formulieren, nie als Zusage.
- **Barrierefreiheit:** Für B2B-Dienstleistungen besteht nach BFSG meist keine Pflicht, die Regeln aus Kapitel 8 trotzdem einhalten.
- Vor dem Livegang juristisch prüfen lassen.

---

## 11. QA-Checkliste vor Veröffentlichung

- [ ] Fakten aus Kapitel 2 stimmen (Preise, HRB 40448 P, USt-IdNr., Hoster, Versicherung)
- [ ] Eine H1, eindeutiger Title und eindeutige Description
- [ ] robots: Staging `noindex` / Live `index` + Canonical + Sitemap
- [ ] Mobil 390 px und Desktop 1.440 px geprüft, kein horizontales Scrollen
- [ ] Tastaturbedienung und Fokusring geprüft
- [ ] Formular: Testanfrage über Web3Forms kommt an, Fehler- und Erfolgsmeldung sichtbar
- [ ] Impressum, Datenschutz, AGB im Footer erreichbar
- [ ] Keine Konsolenfehler, keine kaputten Links
- [ ] © 2027 und „Stand“-Daten aktuell
- [ ] Lighthouse: Performance, Barrierefreiheit, Best Practices, SEO jeweils ≥ 90

---

## Anhang A – Vollständiges CSS (unverändert übernehmen)

```css
/* ==========================================================
   EcomFix by PlusFix – Design System (Blueprint V2.0)
   ========================================================== */
:root{
  --cyan:#15B6E8;
  --cyan-50:#EEF9FE;
  --cyan-100:#D3F0FB;
  --cyan-200:#A8E2F7;
  --teal:#08799F;
  --teal-dark:#065E7C;
  --ink:#333333;
  --ink-2:#4B5257;
  --muted:#5A6368;
  --line:#DCE3E6;
  --line-soft:#E8EEF0;
  --bg:#FFFFFF;
  --bg-soft:#F2F5F6;
  --dark:#2B2F32;
  --dark-2:#33383B;
  --focus:#FFBF47;
  --error:#A51D2D;
  --error-bg:#FCEEF0;
  --success:#0F6B46;
  --success-bg:#E8F5EE;
  --warn-bg:#FFF6E3;
  --warn-ink:#6B4A00;

  --radius-lg:24px;
  --radius:16px;
  --radius-sm:10px;
  --shadow-xs:0 1px 2px rgba(23,35,41,.06);
  --shadow-sm:0 1px 3px rgba(23,35,41,.06),0 1px 2px rgba(23,35,41,.04);
  --shadow:0 12px 32px -14px rgba(16,44,58,.22),0 2px 6px rgba(16,44,58,.05);
  --shadow-lg:0 40px 80px -30px rgba(10,46,64,.35),0 8px 24px -8px rgba(10,46,64,.12);

  --maxw:1180px;
  --gutter:clamp(20px,4vw,40px);
  --font:-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,Roboto,"Helvetica Neue",Arial,sans-serif;
  --ease:cubic-bezier(.2,.7,.2,1);
}

*,*::before,*::after{box-sizing:border-box}
[hidden]{display:none!important}
html{-webkit-text-size-adjust:100%}
body{
  margin:0;font-family:var(--font);font-size:1.0625rem;line-height:1.65;
  color:var(--ink);background:var(--bg);
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;
}
@media (min-width:900px){body{font-size:1.125rem}}
img,svg{display:block;max-width:100%}
svg.ico{width:1.25em;height:1.25em;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
h1,h2,h3,h4{overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto;margin:0;line-height:1.15;letter-spacing:-.02em;color:var(--ink);font-weight:750}
h1{font-size:clamp(2rem,1.1rem + 3.4vw,3.5rem);letter-spacing:-.03em}
h2{font-size:clamp(1.625rem,1.1rem + 1.8vw,2.5rem)}
h3{font-size:clamp(1.25rem,1.1rem + .4vw,1.5rem);letter-spacing:-.01em}
h4{font-size:1.0625rem;letter-spacing:0}
p{margin:0}
a{color:var(--teal);text-decoration-thickness:1px;text-underline-offset:3px}
a:hover{color:var(--teal-dark)}
ul,ol{margin:0;padding:0}
button,input,select,textarea{font:inherit;color:inherit}
::selection{background:var(--cyan-100)}

/* Focus – Fokusgelb mit dunklem Außenring (≥3:1 auf allen Flächen) */
:focus{outline:none}
:focus-visible{outline:2px solid transparent;box-shadow:0 0 0 3px var(--focus),0 0 0 6px var(--ink);border-radius:6px}
.on-dark :focus-visible{box-shadow:0 0 0 3px var(--focus),0 0 0 6px #fff}

.sr-only{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.skip{position:absolute;left:16px;top:-100px;z-index:200;background:var(--ink);color:#fff;padding:12px 18px;border-radius:10px;font-weight:600;text-decoration:none}
.skip:focus{top:12px;color:#fff}

.wrap{width:100%;max-width:calc(var(--maxw) + 2*var(--gutter));margin-inline:auto;padding-inline:var(--gutter)}
.section{padding-block:clamp(64px,8vw,112px)}
.section--soft{background:var(--bg-soft)}
.section--tight{padding-block:clamp(48px,6vw,80px)}
.eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:.8125rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--teal)}
.eyebrow::before{content:"";width:18px;height:2px;border-radius:2px;background:var(--cyan)}
.section-head{max-width:760px;margin-bottom:clamp(32px,4vw,56px)}
.section-head--center{margin-inline:auto;text-align:center}
.section-head--center .eyebrow{justify-content:center}
.section-head h2{margin-top:14px}
.section-head p{margin-top:16px;color:var(--muted);font-size:1.0625em}
.lead{font-size:clamp(1.0625rem,1rem + .35vw,1.25rem);color:var(--ink-2);line-height:1.6}
.muted{color:var(--muted)}
.fine{font-size:.875rem;color:var(--muted);line-height:1.5}

/* ---------- Buttons ---------- */
.btn{
  --b-bg:var(--ink);--b-fg:#fff;--b-bd:var(--ink);
  display:inline-flex;align-items:center;justify-content:center;gap:10px;
  min-height:52px;padding:0 24px;border-radius:12px;border:2px solid var(--b-bd);
  background:var(--b-bg);color:var(--b-fg);font-size:1rem;font-weight:700;letter-spacing:.005em;
  text-decoration:none;cursor:pointer;white-space:nowrap;
  transition:transform .15s var(--ease),box-shadow .2s var(--ease),background-color .2s,border-color .2s,color .2s;
}
.btn:hover{color:var(--b-fg);transform:translateY(-1px)}
.btn:active{transform:translateY(0)}
.btn svg.ico{width:18px;height:18px;transition:transform .2s var(--ease)}
.btn:hover svg.ico.arr{transform:translateX(3px)}
.btn--primary{--b-bg:var(--cyan);--b-fg:#1E2326;--b-bd:var(--cyan);box-shadow:0 8px 20px -10px rgba(21,182,232,.8)}
.btn--primary:hover{--b-bg:#3CC3EE;--b-bd:#3CC3EE;box-shadow:0 12px 26px -10px rgba(21,182,232,.9)}
.btn--dark{--b-bg:var(--ink);--b-fg:#fff;--b-bd:var(--ink)}
.btn--dark:hover{--b-bg:#1F2326;--b-bd:#1F2326}
.btn--ghost{--b-bg:transparent;--b-fg:var(--ink);--b-bd:#C9D3D7}
.btn--ghost:hover{--b-bd:var(--ink);--b-bg:#fff}
.on-dark .btn--ghost{--b-fg:#fff;--b-bd:rgba(255,255,255,.4)}
.on-dark .btn--ghost:hover{--b-bg:rgba(255,255,255,.08);--b-bd:#fff}
.btn--sm{min-height:42px;padding:0 16px;font-size:.9375rem;border-radius:10px}
.btn--block{width:100%}
.btn[disabled],.btn[aria-disabled="true"]{opacity:.6;cursor:not-allowed;transform:none}
.btn-row{display:flex;flex-wrap:wrap;gap:12px}
.link-arrow{display:inline-flex;align-items:center;gap:6px;font-weight:700;text-decoration:none;color:var(--teal)}
.link-arrow svg.ico{width:18px;height:18px;transition:transform .2s var(--ease)}
.link-arrow:hover svg.ico{transform:translateX(3px)}
.linkbtn{background:none;border:0;padding:0;color:var(--teal);font-weight:600;text-decoration:underline;text-underline-offset:3px;cursor:pointer}

/* ---------- Preview bar ---------- */
.preview-bar{background:var(--dark);color:#E9EEF0;font-size:.8125rem}
.preview-bar .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:38px;padding-block:6px}
.preview-bar p{display:flex;align-items:center;gap:8px}
.preview-bar .dot{width:8px;height:8px;border-radius:50%;background:var(--focus);flex:none}
.preview-bar button{background:transparent;border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:999px;padding:3px 12px;font-size:.8125rem;cursor:pointer;white-space:nowrap}
.preview-bar button[aria-pressed="true"]{background:var(--focus);color:#2B2F32;border-color:var(--focus);font-weight:700}
@media (max-width:640px){.preview-bar .long{display:none}}

/* Redaktionshinweise */
.todo{display:none}
body.show-notes .todo{display:flex;gap:8px;align-items:flex-start;margin-top:12px;padding:10px 12px;border-radius:10px;border:1.5px dashed #C99A2E;background:var(--warn-bg);color:var(--warn-ink);font-size:.875rem;line-height:1.45;font-weight:500}
body.show-notes .todo::before{content:"Offen";flex:none;font-size:.6875rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;background:#C99A2E;color:#fff;padding:2px 6px;border-radius:4px;margin-top:1px}
body.show-notes span.todo{display:inline-flex;margin:0 0 0 6px;padding:2px 8px}

/* ---------- Header ---------- */
.header{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.86);backdrop-filter:saturate(1.6) blur(14px);-webkit-backdrop-filter:saturate(1.6) blur(14px);border-bottom:1px solid transparent;transition:border-color .2s,box-shadow .2s}
.header.is-scrolled{border-bottom-color:var(--line-soft);box-shadow:0 6px 24px -18px rgba(16,44,58,.35)}
.header .wrap{display:flex;align-items:center;gap:24px;min-height:76px}
.brand{display:inline-flex;align-items:center;gap:12px;text-decoration:none;color:var(--ink);flex:none}
.brand:hover{color:var(--ink)}
.brand__mark{width:40px;height:40px}
.brand__text{display:flex;flex-direction:column;line-height:1}
.brand__name{font-size:1.375rem;font-weight:800;letter-spacing:-.03em}
.brand__name b{color:var(--cyan);font-weight:800}
.brand__by{font-size:.6875rem;font-weight:600;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-top:4px}
.nav{margin-inline-start:auto}
.nav ul{list-style:none;display:flex;align-items:center;gap:4px}
.nav a{display:block;padding:10px 12px;border-radius:10px;font-size:.9375rem;font-weight:600;color:var(--ink-2);text-decoration:none;position:relative;white-space:nowrap}
.nav a:hover{color:var(--ink);background:var(--bg-soft)}
.nav a[aria-current="page"]{color:var(--ink)}
.nav a[aria-current="page"]::after{content:"";position:absolute;left:12px;right:12px;bottom:3px;height:2px;border-radius:2px;background:var(--cyan)}
.header__cta{flex:none}
.menu-btn{display:none;margin-inline-start:auto;width:46px;height:46px;border-radius:12px;border:1px solid var(--line);background:#fff;align-items:center;justify-content:center;cursor:pointer}
.menu-btn svg.ico{width:22px;height:22px}
@media (max-width:1080px){
  .nav a{padding:10px 9px;font-size:.875rem}
}
@media (max-width:960px){
  .menu-btn{display:inline-flex}
  .header__cta{display:none}
  .nav{position:fixed;inset:76px 0 0 0;background:#fff;padding:20px var(--gutter) 32px;overflow:auto;display:none;border-top:1px solid var(--line-soft)}
  .nav.is-open{display:block;animation:fadeIn .2s var(--ease)}
  .nav ul{flex-direction:column;align-items:stretch;gap:2px}
  .nav a{font-size:1.125rem;padding:16px 12px;border-bottom:1px solid var(--line-soft);border-radius:0}
  .nav a[aria-current="page"]::after{left:0;right:auto;top:14px;bottom:14px;width:3px;height:auto}
  .nav .nav__cta{display:block;margin-top:20px}
  .nav .nav__cta .btn{width:100%}
}
@media (min-width:961px){.nav .nav__cta{display:none}}

/* ---------- Pages / router ---------- */
html.js .page{display:none}
html.js .page.is-active{display:block;animation:pageIn .45s var(--ease)}
@keyframes pageIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.page:focus{outline:none}
.page:focus-visible,h1[tabindex="-1"]:focus,h1[tabindex="-1"]:focus-visible{outline:none;box-shadow:none}

/* ---------- Hero ---------- */
.hero{position:relative;overflow:hidden;padding-block:clamp(40px,5vw,72px) clamp(64px,8vw,104px)}
.hero h1{font-size:clamp(2.125rem,1.2rem + 3vw,3.375rem)}
.hero::before{
  content:"";position:absolute;inset:0;z-index:-2;
  background:
    radial-gradient(60% 70% at 85% 20%,rgba(21,182,232,.16),transparent 60%),
    radial-gradient(40% 50% at 5% 90%,rgba(21,182,232,.08),transparent 60%),
    linear-gradient(180deg,#FBFDFE,#fff);
}
.hero::after{
  content:"";position:absolute;inset:0;z-index:-1;opacity:.55;
  background-image:linear-gradient(var(--line-soft) 1px,transparent 1px),linear-gradient(90deg,var(--line-soft) 1px,transparent 1px);
  background-size:48px 48px;
  -webkit-mask-image:radial-gradient(70% 60% at 70% 30%,#000 10%,transparent 75%);
  mask-image:radial-gradient(70% 60% at 70% 30%,#000 10%,transparent 75%);
}
.hero__grid{display:grid;grid-template-columns:1.02fr 1fr;gap:clamp(32px,5vw,72px);align-items:center}
.hero h1{margin-top:20px}
.hero h1 .accent{display:block;color:var(--teal)}
.hero .lead{margin-top:22px;max-width:560px}
.price-pill{display:inline-flex;align-items:center;gap:14px;margin-top:28px;padding:10px 18px 10px 10px;border-radius:999px;background:#fff;border:1px solid var(--line);box-shadow:var(--shadow-sm)}
.price-pill__tag{background:var(--ink);color:#fff;border-radius:999px;padding:6px 14px;font-weight:800;font-size:1rem;white-space:nowrap}
.price-pill__tag small{font-weight:600;opacity:.8;font-size:.8em}
.price-pill__txt{font-size:.875rem;color:var(--ink-2);line-height:1.35}
.hero .btn-row{margin-top:28px}
.checks{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:28px;list-style:none;font-size:.9375rem;color:var(--ink-2)}
.checks li{display:flex;align-items:center;gap:8px}
.checks svg.ico{color:var(--teal);width:18px;height:18px;stroke-width:2.4}
.badge-brand{display:inline-flex;align-items:center;gap:8px;padding:6px 12px 6px 6px;border-radius:999px;background:var(--cyan-50);border:1px solid var(--cyan-100);font-size:.8125rem;font-weight:700;color:var(--teal-dark)}
.badge-brand span{background:#fff;border-radius:999px;padding:2px 10px;color:var(--ink);box-shadow:var(--shadow-xs)}

/* Flow visual */
.flow{position:relative}
.flow__card{position:relative;background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);box-shadow:var(--shadow-lg);overflow:hidden}
.flow__bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-bottom:1px solid var(--line-soft);background:linear-gradient(180deg,#fff,#FAFCFD)}
.flow__dots{display:flex;gap:6px}
.flow__dots i{width:10px;height:10px;border-radius:50%;background:#E1E7EA}
.flow__title{font-size:.8125rem;font-weight:700;color:var(--ink-2);letter-spacing:.02em}
.status{display:inline-flex;align-items:center;gap:6px;font-size:.75rem;font-weight:700;color:var(--success);background:var(--success-bg);padding:4px 10px;border-radius:999px}
.status::before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor;animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}
.flow__svg{padding:10px 8px 6px}
.flow__svg svg{width:100%;height:auto}
.flow-line{fill:none;stroke:var(--cyan);stroke-width:2;stroke-dasharray:4 8;animation:dash 1.4s linear infinite}
.flow-line--base{stroke:var(--cyan-100);stroke-dasharray:none;stroke-width:6;animation:none}
@keyframes dash{to{stroke-dashoffset:-24}}
.flow__legend{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--line-soft)}
.flow__legend div{padding:12px 16px;font-size:.75rem;color:var(--muted);line-height:1.3}
.flow__legend div+div{border-inline-start:1px solid var(--line-soft)}
.flow__legend b{display:block;color:var(--ink);font-size:.8125rem;margin-bottom:2px}
.float{position:absolute;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);padding:12px 14px;display:flex;align-items:center;gap:12px;font-size:.8125rem;line-height:1.3;animation:floaty 6s ease-in-out infinite}
.float b{display:block;font-size:.9375rem;color:var(--ink)}
.float .ic{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:var(--cyan-50);color:var(--teal)}
.float .ic svg.ico{width:20px;height:20px}
.float--a{right:-26px;bottom:-30px}
.float--b{left:-34px;top:-26px;animation-delay:-3s}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@media (max-width:1180px){.float--a{right:-8px}.float--b{left:-8px}}
@media (max-width:960px){
  .hero__grid{grid-template-columns:1fr}
  .flow{max-width:620px;margin-inline:auto;width:100%}
}
@media (max-width:560px){.float{display:none}.flow__legend div{padding:10px}}

/* Sub-hero for inner pages */
.subhero{position:relative;overflow:hidden;padding-block:clamp(48px,6vw,88px) clamp(40px,5vw,72px);background:linear-gradient(180deg,#F7FBFC,#fff)}
.subhero::after{content:"";position:absolute;inset:0;z-index:0;opacity:.6;pointer-events:none;background-image:linear-gradient(var(--line-soft) 1px,transparent 1px),linear-gradient(90deg,var(--line-soft) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:radial-gradient(50% 80% at 90% 0%,#000,transparent 70%);mask-image:radial-gradient(50% 80% at 90% 0%,#000,transparent 70%)}
.subhero>.wrap{position:relative;z-index:1}
.subhero h1{margin-top:16px;max-width:860px}
.subhero .lead{margin-top:20px;max-width:720px}
.subhero .btn-row{margin-top:28px}
.crumbs{display:flex;flex-wrap:wrap;gap:6px;list-style:none;font-size:.875rem;color:var(--muted);margin-bottom:18px}
.crumbs li+li::before{content:"/";margin-inline-end:6px;color:#B5C0C5}
.crumbs a{color:var(--muted);text-decoration:none}
.crumbs a:hover{color:var(--teal);text-decoration:underline}

/* ---------- Grids & cards ---------- */
.grid{display:grid;gap:20px}
.g-2{grid-template-columns:repeat(2,1fr)}
.g-3{grid-template-columns:repeat(3,1fr)}
.g-4{grid-template-columns:repeat(4,1fr)}
@media (max-width:1000px){.g-4{grid-template-columns:repeat(2,1fr)}.g-3{grid-template-columns:repeat(2,1fr)}}
@media (max-width:640px){.g-2,.g-3,.g-4{grid-template-columns:1fr}}

.card{position:relative;background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:28px;box-shadow:var(--shadow-xs);transition:transform .25s var(--ease),box-shadow .25s var(--ease),border-color .25s}
.card--hover:hover{transform:translateY(-3px);box-shadow:var(--shadow);border-color:#CFE0E6}
.card h3{font-size:1.1875rem;margin-top:18px}
.card p{margin-top:10px;color:var(--muted);font-size:1rem;line-height:1.6}
.ic-box{width:48px;height:48px;border-radius:12px;display:grid;place-items:center;background:var(--cyan-50);color:var(--teal);border:1px solid var(--cyan-100)}
.ic-box svg.ico{width:24px;height:24px}
.ic-box--dark{background:var(--ink);color:var(--cyan);border-color:var(--ink)}
.card__num{position:absolute;top:24px;right:24px;font-size:.8125rem;font-weight:700;color:#B3BEC3;font-variant-numeric:tabular-nums}
.card--link{text-decoration:none;color:inherit;display:flex;flex-direction:column}
.card--link:hover{color:inherit}
.card--link .link-arrow{margin-top:auto;padding-top:18px}

/* Service list (compact) */
.svc{display:flex;gap:16px;align-items:flex-start;padding:22px;border-radius:var(--radius);background:#fff;border:1px solid var(--line);transition:border-color .2s,box-shadow .2s}
.svc:hover{border-color:#C6DCE4;box-shadow:var(--shadow-sm)}
.svc .ic-box{width:44px;height:44px;flex:none}
.svc h3{font-size:1.0625rem;margin:0}
.svc p{margin-top:4px;font-size:.9375rem;color:var(--muted);line-height:1.5}
.benefit{align-self:flex-start;display:inline-flex;line-height:1.35;border-radius:8px!important;align-items:center;gap:6px;margin-top:16px;font-size:.8125rem;font-weight:700;color:var(--teal-dark);background:var(--cyan-50);padding:3px 10px;border-radius:999px}

/* Problem cards */
.problem{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:28px;position:relative;overflow:hidden}
.problem::after{content:"";position:absolute;right:-30px;top:-30px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle,var(--cyan-50),transparent 70%)}
.problem h3{margin-top:18px;font-size:1.1875rem}
.problem p{margin-top:10px;color:var(--muted);font-size:1rem}
.chaos{display:flex;flex-wrap:wrap;gap:6px;margin-top:18px}
.chaos span{font-size:.75rem;font-weight:600;color:var(--ink-2);background:var(--bg-soft);border:1px solid var(--line-soft);border-radius:6px;padding:3px 8px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}

/* Split */
.split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(32px,5vw,72px);align-items:center}
.split--top{align-items:start}
@media (max-width:900px){.split{grid-template-columns:1fr}}
.points{list-style:none;display:grid;gap:18px;margin-top:28px}
.points li{display:flex;gap:14px}
.points .ic-box{width:40px;height:40px;flex:none;border-radius:10px}
.points .ic-box svg.ico{width:20px;height:20px}
.points h3{font-size:1.0625rem;letter-spacing:0}
.points p{font-size:.9688rem;color:var(--muted);margin-top:2px;line-height:1.55}

/* Before / After */
.compare{background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);box-shadow:var(--shadow);overflow:hidden}
.compare__cols{display:grid;grid-template-columns:1fr 1fr}
.compare__col{padding:26px}
.compare__col+.compare__col{background:linear-gradient(180deg,var(--cyan-50),#fff);border-inline-start:1px solid var(--line-soft)}
.compare__col h3{font-size:.8125rem;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);font-weight:800;display:flex;align-items:center;gap:8px}
.compare__col+.compare__col h3{color:var(--teal-dark)}
.compare ul{list-style:none;margin-top:16px;display:grid;gap:12px}
.compare li{display:flex;gap:10px;align-items:flex-start;font-size:.9375rem;line-height:1.45}
.compare li svg.ico{width:18px;height:18px;margin-top:3px;stroke-width:2.2}
.compare .no svg.ico{color:#9AA6AB}
.compare .yes svg.ico{color:var(--success)}
.compare__foot{padding:16px 26px;border-top:1px solid var(--line-soft);font-size:.875rem;color:var(--muted);display:flex;align-items:center;gap:10px;background:#fff}
@media (max-width:520px){.compare__cols{grid-template-columns:1fr}.compare__col+.compare__col{border-inline-start:0;border-top:1px solid var(--line-soft)}}

/* Segments */
.seg-card{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:30px;transition:transform .25s var(--ease),box-shadow .25s}
.seg-card:hover{transform:translateY(-3px);box-shadow:var(--shadow)}
.seg-card .tag{align-self:flex-start;font-size:.75rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:5px 10px;border-radius:999px;background:var(--bg-soft);color:var(--ink-2)}
.seg-card h3{margin-top:18px;font-size:1.3125rem;line-height:1.25}
.seg-card p{margin-top:12px;color:var(--muted);font-size:.9688rem}
.seg-card ul{list-style:none;margin-top:20px;padding-top:20px;border-top:1px solid var(--line-soft);display:grid;gap:10px}
.seg-card li{display:flex;gap:10px;font-size:.9375rem;align-items:flex-start;line-height:1.45}
.seg-card li svg.ico{color:var(--teal);width:18px;height:18px;margin-top:3px;stroke-width:2.4}
.seg-card--featured{background:var(--dark);border-color:var(--dark);color:#fff}
.seg-card--featured h3{color:#fff}
.seg-card--featured p{color:#C5CED2}
.seg-card--featured .tag{background:rgba(21,182,232,.16);color:#8FDDF6}
.seg-card--featured ul{border-top-color:rgba(255,255,255,.12)}
.seg-card--featured li svg.ico{color:var(--cyan)}

/* Platform cards */
.plat{display:flex;flex-direction:column;gap:14px;background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:24px;text-decoration:none;color:inherit;transition:transform .25s var(--ease),box-shadow .25s,border-color .25s}
a.plat:hover{transform:translateY(-3px);box-shadow:var(--shadow);border-color:#C6DCE4;color:inherit}
.plat__top{display:flex;align-items:center;justify-content:space-between;gap:12px}
.mono{width:46px;height:46px;border-radius:12px;display:grid;place-items:center;font-weight:800;font-size:1.125rem;color:#fff;background:var(--ink);letter-spacing:-.02em}
.mono--cyan{background:var(--cyan);color:#1E2326}
.mono--teal{background:var(--teal)}
.mono--soft{background:var(--bg-soft);color:var(--ink-2);border:1px dashed #BFCAD0}
.plat h3{font-size:1.125rem}
.plat p{font-size:.9375rem;color:var(--muted);line-height:1.5}
.pill{display:inline-flex;align-items:center;gap:6px;font-size:.75rem;font-weight:700;padding:4px 10px;border-radius:999px;white-space:nowrap}
.pill--ok{background:var(--success-bg);color:var(--success)}
.pill--check{background:var(--warn-bg);color:var(--warn-ink)}
.pill--info{background:var(--cyan-50);color:var(--teal-dark)}

/* Price formula */
.formula{display:flex;align-items:stretch;justify-content:center;flex-wrap:wrap;gap:14px;margin-bottom:40px}
.formula__item{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:20px 26px;min-width:210px;text-align:center;box-shadow:var(--shadow-xs)}
.formula__item--main{background:var(--dark);border-color:var(--dark);color:#fff}
.formula__val{font-size:2.25rem;font-weight:800;letter-spacing:-.03em;line-height:1.1;font-variant-numeric:tabular-nums}
.formula__item--main .formula__val{color:#fff}
.formula__lbl{font-size:.875rem;color:var(--muted);margin-top:6px;line-height:1.4}
.formula__item--main .formula__lbl{color:#C5CED2}
.formula__op{display:grid;place-items:center;font-size:1.75rem;font-weight:300;color:#A3B0B6;width:24px}
@media (max-width:720px){.formula__op{width:100%;height:10px}.formula__item{width:100%}}

/* ---------- Calculator ---------- */
.calc{display:grid;grid-template-columns:1.35fr 1fr;gap:24px;align-items:start}
@media (max-width:960px){.calc{grid-template-columns:1fr}}
.calc__form{background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:clamp(20px,3vw,34px);box-shadow:var(--shadow-sm)}
.calc__step{border:0;margin:0;padding:0}
.calc__step+.calc__step{margin-top:28px;padding-top:28px;border-top:1px solid var(--line-soft)}
.calc__step legend{float:left;display:flex;align-items:center;gap:12px;padding:0;font-weight:750;font-size:1.0625rem;color:var(--ink);width:100%}
.calc__step legend .opt{margin-inline-start:auto;font-size:.8125rem;font-weight:700;color:var(--teal-dark);background:var(--cyan-50);padding:3px 10px;border-radius:999px}
.step-no{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:var(--ink);color:#fff;font-size:.8125rem;font-weight:800;flex:none}
.calc__step legend+*{clear:both}
.calc__step legend{margin-bottom:14px}
.calc__step legend+.calc__hint{margin-top:-8px}
.calc__step .calc__hint+.calc__body{margin-top:14px}
.calc__step legend+.calc__body{margin-top:0}
.calc__hint{font-size:.875rem;color:var(--muted);margin-top:6px;margin-inline-start:40px;line-height:1.45}
.calc__body{margin-top:16px}

.seg-opts{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
@media (max-width:560px){.seg-opts{grid-template-columns:repeat(2,1fr)}}
.opt-card{position:relative;display:block;cursor:pointer}
.opt-card input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.opt-card span{display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:8px 12px;border:1.5px solid var(--line);border-radius:12px;font-weight:650;font-size:.9688rem;background:#fff;transition:border-color .15s,background .15s,box-shadow .15s;text-align:center}
.opt-card:hover span{border-color:#AFC4CC}
.opt-card input:checked+span{border-color:var(--ink);background:var(--cyan-50);box-shadow:inset 0 0 0 1px var(--ink)}
.opt-card input:checked+span::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--cyan);box-shadow:0 0 0 3px #fff,0 0 0 4px var(--ink)}
.opt-card input:focus-visible+span{box-shadow:0 0 0 3px var(--focus),0 0 0 6px var(--ink)}

.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{position:relative;cursor:pointer}
.chip input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.chip span{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1.5px solid var(--line);border-radius:999px;font-size:.9375rem;font-weight:600;background:#fff;transition:all .15s}
.chip span::before{content:"";width:16px;height:16px;border-radius:5px;border:1.5px solid #9DADB4;background:#fff;transition:all .15s;flex:none}
.chip:hover span{border-color:#AFC4CC}
.chip input:checked+span{border-color:var(--ink);background:var(--cyan-50)}
.chip input:checked+span::before{background:var(--ink);border-color:var(--ink)}
.chip span{position:relative}
.chip input:checked+span::after{content:"";position:absolute;left:21.5px;top:50%;width:5px;height:9px;border:solid var(--cyan);border-width:0 2.5px 2.5px 0;transform:translateY(-62%) rotate(45deg)}
.chip input:disabled+span{opacity:.45;cursor:not-allowed;text-decoration:line-through}
.chip input:focus-visible+span{box-shadow:0 0 0 3px var(--focus),0 0 0 6px var(--ink)}

.stepper{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:16px;padding:14px 16px;border-radius:12px;background:var(--bg-soft)}
.stepper label{font-size:.9375rem;font-weight:600}
.stepper__ctl{display:flex;align-items:center;background:#fff;border:1.5px solid var(--line);border-radius:12px;overflow:hidden}
.stepper__ctl button{width:44px;height:44px;border:0;background:#fff;font-size:1.25rem;font-weight:600;cursor:pointer;color:var(--ink);display:grid;place-items:center}
.stepper__ctl button:hover{background:var(--cyan-50)}
.stepper__ctl input{width:56px;height:44px;border:0;border-inline:1.5px solid var(--line-soft);text-align:center;font-weight:700;-moz-appearance:textfield;appearance:textfield}
.stepper__ctl input::-webkit-outer-spin-button,.stepper__ctl input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}

.orders{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.orders .input{max-width:180px;font-size:1.25rem;font-weight:750;font-variant-numeric:tabular-nums}
.orders__unit{color:var(--muted);font-size:.9375rem}
.range{margin-top:18px;position:relative}
.range input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:28px;background:transparent;cursor:pointer;margin:0}
.range input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:8px;background:linear-gradient(90deg,var(--cyan) 0 var(--fill,45%),#E3EAED var(--fill,45%) 100%)}
.range input[type=range]::-moz-range-track{height:8px;border-radius:8px;background:#E3EAED}
.range input[type=range]::-moz-range-progress{height:8px;border-radius:8px;background:var(--cyan)}
.range input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;border-radius:50%;background:#fff;border:3px solid var(--ink);margin-top:-9px;box-shadow:0 2px 8px rgba(0,0,0,.18)}
.range input[type=range]::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fff;border:3px solid var(--ink);box-shadow:0 2px 8px rgba(0,0,0,.18)}
.range input[type=range]:focus-visible{box-shadow:none}
.range input[type=range]:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 3px var(--focus),0 0 0 6px var(--ink)}
.range input[type=range]:focus-visible::-moz-range-thumb{box-shadow:0 0 0 3px var(--focus),0 0 0 6px var(--ink)}
.range__scale{position:relative;height:22px;margin-top:6px;font-size:.75rem;color:var(--muted);font-variant-numeric:tabular-nums}
.range__scale span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}
.range__scale span:first-child{transform:none;left:0}
.range__scale span:last-child{transform:none;right:0}
.range__scale .mark{left:50%;font-weight:700;color:var(--teal-dark)}
.range__scale .mark::before{content:"";position:absolute;left:50%;top:-14px;width:2px;height:10px;background:var(--teal);border-radius:2px}

/* Form fields */
.field{display:flex;flex-direction:column;gap:6px}
.field+.field{margin-top:18px}
.label{font-weight:650;font-size:.9688rem;color:var(--ink)}
.label .req{color:var(--error);margin-inline-start:2px}
.label .optional{font-weight:500;color:var(--muted);font-size:.875rem;margin-inline-start:6px}
.help{font-size:.875rem;color:var(--muted);line-height:1.45}
.input,.select,.textarea{width:100%;min-height:52px;padding:12px 14px;border:1.5px solid #B9C6CC;border-radius:12px;background:#fff;font-size:1rem;transition:border-color .15s,box-shadow .15s}
.input:hover,.select:hover,.textarea:hover{border-color:#8FA1A9}
.input:focus,.select:focus,.textarea:focus{border-color:var(--ink);box-shadow:0 0 0 3px var(--focus),0 0 0 4.5px var(--ink)}
.textarea{min-height:110px;resize:vertical;line-height:1.5}
.select{appearance:none;-webkit-appearance:none;padding-inline-end:44px;background-color:#fff;background-image:linear-gradient(45deg,transparent 50%,var(--ink) 50%),linear-gradient(135deg,var(--ink) 50%,transparent 50%);background-position:calc(100% - 21px) calc(50% + 1px),calc(100% - 16px) calc(50% + 1px);background-size:5px 5px,5px 5px;background-repeat:no-repeat}
.input[aria-invalid="true"],.select[aria-invalid="true"],.textarea[aria-invalid="true"]{border-color:var(--error);background-color:#FFFBFB}
.field-error{display:none;align-items:flex-start;gap:6px;color:var(--error);font-size:.875rem;font-weight:600;line-height:1.4}
.field-error.is-visible{display:flex}
.field-error svg.ico{width:16px;height:16px;margin-top:2px}
.input-num::-webkit-outer-spin-button,.input-num::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.input-num{-moz-appearance:textfield;appearance:textfield}
.note{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:12px;font-size:.875rem;line-height:1.5;background:var(--cyan-50);color:var(--teal-dark);border:1px solid var(--cyan-100)}
.note svg.ico{width:18px;height:18px;margin-top:2px}
.note--warn{background:var(--warn-bg);color:var(--warn-ink);border-color:#F1DDAE}
.calc .note{margin-top:12px}

/* Result */
.result{position:sticky;top:96px;background:var(--dark);color:#fff;border-radius:var(--radius-lg);padding:clamp(22px,3vw,32px);box-shadow:var(--shadow-lg);overflow:hidden}
.result::before{content:"";position:absolute;right:-80px;top:-80px;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(21,182,232,.35),transparent 65%);pointer-events:none}
.result>*{position:relative}
.result__label{font-size:.8125rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#9FD9EC}
.result__price{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 12px;margin-top:10px}
.result__amount{font-size:clamp(2.75rem,2rem + 3vw,4rem);font-weight:800;letter-spacing:-.04em;line-height:1;font-variant-numeric:tabular-nums;color:#fff}
.result__amount--text{font-size:clamp(1.75rem,1.4rem + 1.4vw,2.25rem);letter-spacing:-.02em;line-height:1.15}
.result__unit{font-size:.9375rem;color:#C5CED2;font-weight:600}
.result__msg{margin-top:14px;font-size:.9375rem;color:#DDE4E7;line-height:1.55}
.result__lines{margin:22px 0 0;padding:16px 0 0;border-top:1px solid rgba(255,255,255,.12);display:grid;gap:10px}
.result__lines div{display:flex;justify-content:space-between;gap:16px;font-size:.9375rem}
.result__lines dt{color:#C5CED2}
.result__lines dd{margin:0;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.result__lines .total{padding-top:10px;border-top:1px dashed rgba(255,255,255,.18)}
.result__lines .total dt{color:#fff;font-weight:700}
.quota{margin-top:20px;padding:14px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}
.quota__head{display:flex;justify-content:space-between;gap:10px;font-size:.8125rem;color:#C5CED2}
.quota__head b{color:#fff;font-variant-numeric:tabular-nums}
.quota__bar{height:8px;border-radius:8px;background:rgba(255,255,255,.12);margin-top:10px;overflow:hidden}
.quota__bar span{display:block;height:100%;width:0;border-radius:8px;background:var(--cyan);transition:width .4s var(--ease),background-color .3s}
.quota--over .quota__bar span{background:var(--focus)}
.result__sys{display:flex;gap:10px;align-items:flex-start;margin-top:14px;font-size:.875rem;color:#DDE4E7;line-height:1.45}
.result__sys svg.ico{color:var(--cyan);width:18px;height:18px;margin-top:2px}
.result .btn{margin-top:22px}
.result .fine{color:#AEB9BE;margin-top:14px;font-size:.8125rem}
.result--invalid .result__amount{color:#7D898F}

/* Tables */
.table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:var(--radius);background:#fff}
table{width:100%;border-collapse:collapse;font-size:.9688rem}
caption{text-align:start;padding:18px 20px 0;font-weight:700}
th,td{padding:14px 20px;text-align:start;border-bottom:1px solid var(--line-soft);vertical-align:top}
thead th{font-size:.8125rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-weight:700;background:#FAFCFC}
tbody tr:last-child td,tbody tr:last-child th{border-bottom:0}
tbody tr:hover{background:#FAFCFD}
td.num,th.num{text-align:end;font-variant-numeric:tabular-nums;white-space:nowrap}
td strong{font-weight:750}

/* Process */
.process{list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:20px;counter-reset:step;position:relative}
.process::before{content:"";position:absolute;top:27px;left:12%;right:12%;height:2px;background:repeating-linear-gradient(90deg,var(--cyan) 0 8px,transparent 8px 16px);z-index:0}
.process li{position:relative;z-index:1;text-align:center;padding:0 8px}
.process__no{width:56px;height:56px;margin:0 auto;border-radius:16px;display:grid;place-items:center;background:#fff;border:2px solid var(--ink);font-weight:800;font-size:1.125rem;box-shadow:0 0 0 8px var(--bg)}
.section--soft .process__no{box-shadow:0 0 0 8px var(--bg-soft)}
.process li:first-child .process__no{background:var(--cyan);border-color:var(--cyan);color:#1E2326}
.process h3{font-size:1.125rem;margin-top:20px}
.process p{margin-top:8px;font-size:.9375rem;color:var(--muted);line-height:1.55}
@media (max-width:860px){
  .process{grid-template-columns:1fr;gap:0}
  .process::before{top:0;bottom:0;left:27px;right:auto;width:2px;height:auto;background:repeating-linear-gradient(180deg,var(--cyan) 0 8px,transparent 8px 16px)}
  .process li{display:grid;grid-template-columns:56px 1fr;gap:0 18px;text-align:start;padding:0 0 28px}
  .process__no{grid-row:span 2;margin:0}
  .process h3{margin-top:12px}
}

/* Timeline (Ablauf page) */
.timeline{list-style:none;position:relative;display:grid;gap:20px}
.timeline::before{content:"";position:absolute;left:27px;top:28px;bottom:28px;width:2px;background:linear-gradient(var(--cyan),var(--cyan-100))}
.tl{display:grid;grid-template-columns:56px 1fr;gap:20px;position:relative}
.tl__no{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:#fff;border:2px solid var(--ink);font-weight:800;font-size:1.125rem;z-index:1}
.tl--hl .tl__no{background:var(--cyan);border-color:var(--cyan);color:#1E2326}
.tl__body{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:24px 26px}
.tl__meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}
.tl__body h3{font-size:1.25rem}
.tl__body>p{margin-top:10px;color:var(--muted);font-size:1rem}
.tl__cols{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:18px}
@media (max-width:640px){.tl__cols{grid-template-columns:1fr}}
.tl__box{background:var(--bg-soft);border-radius:12px;padding:14px 16px}
.tl__box h4{font-size:.8125rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);font-weight:800}
.tl__box ul{list-style:none;margin-top:8px;display:grid;gap:6px;font-size:.9375rem}
.tl__box li{display:flex;gap:8px;align-items:flex-start;line-height:1.45}
.tl__box li svg.ico{width:16px;height:16px;margin-top:4px;color:var(--teal);stroke-width:2.4}

/* Responsibility matrix */
.matrix th[scope=row]{font-weight:650}
.dotc{display:inline-flex;align-items:center;gap:8px;font-weight:600;font-size:.875rem}
.dotc::before{content:"";width:10px;height:10px;border-radius:50%;background:var(--cyan)}
.dotc--you::before{background:var(--ink)}
.dotc--tax::before{background:#fff;border:2px solid var(--teal)}

/* Limits box */
.limits{display:grid;grid-template-columns:1fr 1fr;gap:20px}
@media (max-width:760px){.limits{grid-template-columns:1fr}}
.limit{border-radius:var(--radius);padding:26px;border:1px solid var(--line);background:#fff}
.limit h3{display:flex;align-items:center;gap:10px;font-size:1.125rem}
.limit ul{list-style:none;margin-top:16px;display:grid;gap:10px}
.limit li{display:flex;gap:10px;align-items:flex-start;font-size:.9688rem;line-height:1.5}
.limit li svg.ico{width:18px;height:18px;margin-top:3px;stroke-width:2.4}
.limit--in{border-color:#BFE3D0;background:linear-gradient(180deg,#F3FAF6,#fff)}
.limit--in h3,.limit--in li svg.ico{color:var(--success)}
.limit--out{border-color:#E9D2D5;background:linear-gradient(180deg,#FDF6F7,#fff)}
.limit--out h3,.limit--out li svg.ico{color:var(--error)}
.limit--in h3 span,.limit--out h3 span{color:var(--ink)}

/* Data flow diagram (Systeme) */
.dflow{display:grid;grid-template-columns:repeat(5,1fr);gap:0;align-items:stretch;background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:28px;box-shadow:var(--shadow-sm)}
.dflow__node{position:relative;text-align:center;padding:8px 10px}
.dflow__node .ic-box{margin:0 auto}
.dflow__node h3{font-size:1rem;margin-top:14px}
.dflow__node p{font-size:.8125rem;color:var(--muted);margin-top:6px;line-height:1.45}
.dflow__node+.dflow__node::before{content:"";position:absolute;top:32px;left:-22%;width:44%;height:2px;background:repeating-linear-gradient(90deg,var(--cyan) 0 6px,transparent 6px 12px)}
.dflow__node--core .ic-box{background:var(--ink);color:var(--cyan);border-color:var(--ink);width:56px;height:56px;margin-top:-4px}
@media (max-width:860px){
  .dflow{grid-template-columns:1fr;gap:18px}
  .dflow__node{display:grid;grid-template-columns:48px 1fr;gap:0 16px;text-align:start;align-items:center}
  .dflow__node .ic-box{grid-row:span 2}
  .dflow__node h3{margin-top:0}
  .dflow__node+.dflow__node::before{top:-16px;left:23px;width:2px;height:14px;background:var(--cyan)}
  .dflow__node--core .ic-box{width:48px;height:48px;margin-top:0}
}

/* Roles */
.role{display:flex;flex-direction:column;gap:10px;padding:22px;border-radius:var(--radius);background:#fff;border:1px solid var(--line)}
.role__who{display:flex;align-items:center;gap:10px;font-weight:750}
.role__q{font-size:.9688rem;color:var(--ink-2);font-style:italic}
.role a{margin-top:auto;font-size:.9375rem}

/* FAQ */
.faq-group+.faq-group{margin-top:44px}
.faq-group h2{font-size:1.25rem;margin-bottom:14px;display:flex;align-items:center;gap:10px}
.faq{display:grid;gap:10px}
.faq details{background:#fff;border:1px solid var(--line);border-radius:14px;transition:border-color .2s,box-shadow .2s}
.faq details[open]{border-color:#C6DCE4;box-shadow:var(--shadow-sm)}
.faq summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 22px;font-weight:700;font-size:1.0313rem;line-height:1.4;border-radius:14px}
.faq summary::-webkit-details-marker{display:none}
.faq summary:hover{color:var(--teal-dark)}
.faq summary .tog{width:32px;height:32px;border-radius:50%;background:var(--bg-soft);display:grid;place-items:center;flex:none;transition:transform .25s var(--ease),background .2s}
.faq summary .tog svg.ico{width:18px;height:18px}
.faq details[open] summary .tog{transform:rotate(45deg);background:var(--cyan-100)}
.faq .ans{padding:0 22px 20px;color:var(--ink-2);font-size:1rem;line-height:1.65}
.faq .ans p+p{margin-top:10px}
.faq .ans ul{margin:10px 0 0 20px}
.faq-layout{display:grid;grid-template-columns:260px 1fr;gap:clamp(24px,4vw,56px);align-items:start}
.faq-nav{position:sticky;top:100px;display:grid;gap:4px}
.faq-nav a{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-radius:10px;color:var(--ink-2);text-decoration:none;font-weight:600;font-size:.9688rem}
.faq-nav a:hover{background:var(--bg-soft);color:var(--ink)}
.faq-nav a span{font-size:.75rem;color:var(--muted);background:var(--bg-soft);border-radius:999px;padding:1px 8px}
.faq-help{margin-top:18px;padding:18px;border-radius:14px;background:var(--dark);color:#fff}
.faq-help p{font-size:.9375rem;color:#C5CED2;margin-top:6px}
.faq-help .btn{margin-top:14px;width:100%}
@media (max-width:900px){.faq-layout{grid-template-columns:1fr}.faq-nav{position:static;display:flex;flex-wrap:wrap;gap:6px}.faq-nav a{border:1px solid var(--line)}.faq-help{display:none}}

/* Trust / dark section */
.dark{background:var(--dark);color:#fff;position:relative;overflow:hidden}
.dark::before{content:"";position:absolute;inset:0;background:radial-gradient(50% 70% at 100% 0%,rgba(21,182,232,.18),transparent 60%),radial-gradient(40% 60% at 0% 100%,rgba(21,182,232,.08),transparent 60%);pointer-events:none}
.dark>*{position:relative}
.dark h2,.dark h3{color:#fff}
.dark .eyebrow{color:#8FDDF6}
.dark .section-head p,.dark .muted{color:#C5CED2}
.trust{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
@media (max-width:1000px){.trust{grid-template-columns:repeat(2,1fr)}}
@media (max-width:560px){.trust{grid-template-columns:1fr}}
.trust__item{padding:24px;border-radius:var(--radius);background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1)}
.trust__item .ic-box{background:rgba(21,182,232,.14);border-color:rgba(21,182,232,.3);color:var(--cyan)}
.trust__item h3{font-size:1.0625rem;margin-top:16px}
.trust__item p{font-size:.9375rem;color:#C5CED2;margin-top:8px;line-height:1.55}
.provider{display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;margin-top:40px;padding:24px 28px;border-radius:var(--radius);background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}
.provider__who{display:flex;align-items:center;gap:16px}
.provider__logo{width:52px;height:52px;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;flex:none;font-weight:900;color:var(--ink);font-size:1.25rem;letter-spacing:-.04em}
.provider__logo b{color:var(--cyan)}
.provider p{font-size:.9375rem;color:#C5CED2}
.provider strong{display:block;color:#fff;font-size:1.0625rem}

/* CTA band */
.cta-band{position:relative;overflow:hidden;border-radius:var(--radius-lg);background:linear-gradient(135deg,#2B2F32 0%,#333 55%,#1F4553 140%);color:#fff;padding:clamp(32px,5vw,64px);display:grid;grid-template-columns:1.4fr 1fr;gap:32px;align-items:center}
.cta-band::after{content:"";position:absolute;right:-60px;bottom:-120px;width:380px;height:380px;border-radius:50%;border:56px solid rgba(21,182,232,.12)}
.cta-band>*{position:relative;z-index:1}
.cta-band h2{color:#fff}
.cta-band p{color:#C5CED2;margin-top:14px;max-width:560px}
.cta-band .btn-row{justify-content:flex-end}
.cta-band ul{list-style:none;display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:18px;font-size:.875rem;color:#DDE4E7}
.cta-band li{display:flex;align-items:center;gap:6px}
.cta-band li svg.ico{width:16px;height:16px;color:var(--cyan);stroke-width:2.6}
@media (max-width:860px){.cta-band{grid-template-columns:1fr}.cta-band .btn-row{justify-content:flex-start}}

/* Landing (marketplace) */
.lp-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
@media (max-width:860px){.lp-facts{grid-template-columns:1fr}}
.checklist{list-style:none;display:grid;gap:12px}
.checklist li{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.checklist li svg.ico{width:20px;height:20px;color:var(--success);stroke-width:2.4;margin-top:2px}
.checklist li b{display:block}
.checklist li span{font-size:.9375rem;color:var(--muted)}
.mini-flow{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:22px}
.mini-flow span{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:#fff;border:1px solid var(--line);font-size:.875rem;font-weight:650;box-shadow:var(--shadow-xs)}
.mini-flow i{width:22px;height:2px;background:repeating-linear-gradient(90deg,var(--cyan) 0 4px,transparent 4px 8px)}
.mini-flow span.hl{background:var(--ink);color:#fff;border-color:var(--ink)}

/* Analysis form page */
.form-layout{display:grid;grid-template-columns:1.5fr 1fr;gap:clamp(24px,4vw,48px);align-items:start}
@media (max-width:960px){.form-layout{grid-template-columns:1fr}}
.form-card{background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:clamp(22px,3.5vw,40px);box-shadow:var(--shadow-sm)}
.form-card fieldset{border:0;margin:0;padding:0;min-width:0}
.form-card fieldset+fieldset{margin-top:32px;padding-top:28px;border-top:1px solid var(--line-soft)}
.form-card legend{float:left;width:100%;font-size:1.125rem;font-weight:750;padding:0;margin-bottom:18px;display:flex;align-items:center;gap:12px}
.row-2{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.row-2 .field+.field{margin-top:0}
.row-2+.field,.field+.row-2,.row-2+.row-2{margin-top:18px}
@media (max-width:640px){.row-2{grid-template-columns:1fr}}
.check{display:flex;gap:12px;align-items:flex-start;cursor:pointer;font-size:.9375rem;line-height:1.5}
.check input{width:22px;height:22px;margin:2px 0 0;accent-color:var(--ink);flex:none;cursor:pointer}
.hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;overflow:hidden}
.form-actions{margin-top:28px;display:flex;flex-direction:column;gap:12px}
.form-actions .fine{display:flex;gap:8px;align-items:flex-start}
.form-actions .fine svg.ico{width:16px;height:16px;margin-top:2px;color:var(--teal)}
.spinner{width:18px;height:18px;border-radius:50%;border:2.5px solid rgba(30,35,38,.25);border-top-color:#1E2326;animation:spin .8s linear infinite;display:none}
.is-sending .spinner{display:inline-block}
@keyframes spin{to{transform:rotate(360deg)}}

.alert{display:flex;gap:14px;align-items:flex-start;padding:16px 18px;border-radius:14px;border:1.5px solid;margin-bottom:24px;font-size:.9688rem;line-height:1.55}
.alert[hidden]{display:none}
.alert svg.ico{width:22px;height:22px;flex:none;margin-top:1px}
.alert h3{font-size:1rem;letter-spacing:0}
.alert p{margin-top:4px}
.alert ul{margin:8px 0 0 18px}
.alert li+li{margin-top:4px}
.alert .btn-row{margin-top:12px}
.alert--error{background:var(--error-bg);border-color:#E7B7BE;color:#5E1019}
.alert--error svg.ico,.alert--error h3{color:var(--error)}
.alert--warn{background:var(--warn-bg);border-color:#F1DDAE;color:var(--warn-ink)}
.alert--success{background:var(--success-bg);border-color:#B5DDC8;color:#0B4A31}
.alert--success svg.ico,.alert--success h3{color:var(--success)}
.alert--info{background:var(--cyan-50);border-color:var(--cyan-100);color:var(--teal-dark)}

.prefill{display:flex;gap:14px;align-items:flex-start;padding:16px 18px;border-radius:14px;background:var(--cyan-50);border:1px solid var(--cyan-100);margin-bottom:24px}
.prefill[hidden]{display:none}
.prefill .ic-box{width:40px;height:40px;flex:none;background:#fff}
.prefill b{display:block;font-size:.9688rem}
.prefill p{font-size:.9375rem;color:var(--teal-dark);margin-top:2px}

.aside-stack{display:grid;gap:16px;position:sticky;top:96px}
@media (max-width:960px){.aside-stack{position:static}}
.aside-card{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:24px}
.aside-card h2{font-size:1.125rem;letter-spacing:-.01em}
.aside-card ol{list-style:none;margin-top:16px;display:grid;gap:16px;counter-reset:a}
.aside-card ol li{display:grid;grid-template-columns:32px 1fr;gap:12px;counter-increment:a}
.aside-card ol li::before{content:counter(a);width:32px;height:32px;border-radius:10px;background:var(--cyan-50);color:var(--teal-dark);display:grid;place-items:center;font-weight:800;font-size:.875rem;border:1px solid var(--cyan-100)}
.aside-card ol b{display:block;font-size:.9688rem}
.aside-card ol span{font-size:.875rem;color:var(--muted);line-height:1.45}
.aside-card ul.x{list-style:none;margin-top:12px;display:grid;gap:8px;font-size:.9375rem}
.aside-card ul.x li{display:flex;gap:10px;align-items:center}
.aside-card ul.x svg.ico{width:18px;height:18px;color:var(--error);stroke-width:2.4}
.aside-card--dark{background:var(--dark);border-color:var(--dark);color:#fff}
.aside-card--dark h2{color:#fff}
.aside-card--dark p{color:#C5CED2;font-size:.9375rem;margin-top:8px}
.aside-price{font-size:2rem;font-weight:800;letter-spacing:-.03em;margin-top:6px;font-variant-numeric:tabular-nums}

/* Confirmation */
.confirm{max-width:760px;margin-inline:auto;text-align:center}
.confirm__icon{width:84px;height:84px;margin:0 auto;border-radius:24px;display:grid;place-items:center;background:var(--success-bg);color:var(--success);border:1px solid #B5DDC8}
.confirm__icon svg.ico{width:40px;height:40px;stroke-width:2.4}
.confirm h1{margin-top:24px}
.confirm .lead{margin-top:16px}
.confirm .card{text-align:start;margin-top:40px}
.confirm .btn-row{justify-content:center;margin-top:32px}
.ref{display:inline-flex;gap:8px;align-items:center;margin-top:20px;padding:6px 14px;border-radius:999px;background:var(--bg-soft);font-size:.875rem;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}

/* About */
.values{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.values span{padding:8px 16px;border-radius:999px;border:1px solid var(--line);background:#fff;font-weight:650;font-size:.9375rem}
.stat-card{background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:30px;box-shadow:var(--shadow)}
.stat-card dl{display:grid;gap:0;margin:0}
.stat-card dl div{display:flex;justify-content:space-between;gap:16px;padding:14px 0;border-bottom:1px solid var(--line-soft)}
.stat-card dl div:last-child{border-bottom:0}
.stat-card dt{color:var(--muted);font-size:.9375rem}
.stat-card dd{margin:0;font-weight:700;text-align:end}

/* Contact */
.contact-opts{display:grid;gap:14px}
.contact-opt{display:flex;gap:16px;align-items:center;padding:20px;border-radius:var(--radius);border:1px solid var(--line);background:#fff;text-decoration:none;color:inherit;transition:border-color .2s,box-shadow .2s}
a.contact-opt:hover{border-color:#C6DCE4;box-shadow:var(--shadow-sm);color:inherit}
.contact-opt b{display:block}
.contact-opt span{font-size:.9375rem;color:var(--muted)}

/* Legal */
.legal{max-width:820px}
.legal h2{font-size:1.375rem;margin-top:40px}
.legal h2:first-child{margin-top:0}
.legal p,.legal address{margin-top:12px;font-style:normal;color:var(--ink-2)}
.legal ul{margin:12px 0 0 20px;color:var(--ink-2)}
.ph{display:inline-block;background:var(--bg-soft);border:1px dashed #B9C6CC;border-radius:6px;padding:0 8px;color:var(--muted);font-size:.9375em}

/* Footer */
.footer{background:var(--dark);color:#C5CED2;padding-block:clamp(56px,7vw,88px) 32px;margin-top:0}
.footer__top{display:grid;grid-template-columns:1.4fr repeat(4,1fr);gap:32px}
@media (max-width:960px){.footer__top{grid-template-columns:1fr 1fr}}
@media (max-width:520px){.footer__top{grid-template-columns:1fr}}
.footer .brand{color:#fff}
.footer .brand__by{color:#AEB9BE}
.footer__about{font-size:.9375rem;margin-top:18px;max-width:320px;line-height:1.6}
.footer h2{font-size:.8125rem;text-transform:uppercase;letter-spacing:.12em;color:#fff;font-weight:800}
.footer ul{list-style:none;margin-top:16px;display:grid;gap:10px}
.footer a{color:#DDE4E7;text-decoration:none;font-size:.9375rem}
.footer a:hover{color:#fff;text-decoration:underline}
.footer__bottom{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:56px;padding-top:24px;border-top:1px solid rgba(255,255,255,.12);font-size:.8125rem;color:#AEB9BE}

/* Reveal on scroll */
html.js.motion .reveal{opacity:0;transform:translateY(14px);transition:opacity .6s var(--ease),transform .6s var(--ease)}
html.js.motion .reveal.in{opacity:1;transform:none}

.mt-8{margin-top:8px}.mt-16{margin-top:16px}.mt-24{margin-top:24px}.mt-32{margin-top:32px}.mt-48{margin-top:48px}
.center{text-align:center}
.nowrap{white-space:nowrap}

@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}
  .flow-line{animation:none}
}
@media print{
  .header,.preview-bar,.footer,.menu-btn{display:none}
  html.js .page{display:block}
}

.benefit svg.ico{width:14px;height:14px;stroke-width:2.6}
.card--hover{display:flex;flex-direction:column}
.card--hover .benefit{margin-top:auto;padding-top:3px}
.card--hover p{margin-bottom:16px}
.form-card legend+*{clear:both}
.flow__svg{padding:14px 8px 18px}

/* Mobile refinements */
.hero__grid>*,.split>*,.form-layout>*,.calc>*{min-width:0}
.tl{grid-template-columns:56px minmax(0,1fr)}
@media (max-width:560px){
  .price-pill{gap:10px;padding:8px 14px 8px 8px}
  .price-pill__tag{font-size:.9375rem;padding:6px 12px}
  .price-pill__txt{font-size:.8125rem}
  .hero .btn-row .btn{width:100%}
  .timeline::before{left:21px}
  .tl{grid-template-columns:44px minmax(0,1fr);gap:12px}
  .tl__no{width:44px;height:44px;border-radius:12px;font-size:1rem}
  .tl__body{padding:18px}
  th,td{padding:12px 12px;font-size:.875rem}
  td .pill{white-space:normal;text-align:center}
  thead th{font-size:.6875rem;letter-spacing:.04em}
  .card,.problem{padding:22px}
  .result__lines div{font-size:.875rem}
  .cta-band .btn-row .btn{width:100%}
  .provider .btn{width:100%}
}
@media (min-width:561px){h1,h2,h3,h4{-webkit-hyphens:manual;hyphens:manual}}
@media (max-width:560px){th.num{white-space:normal}td.num{white-space:normal}}
.flow__card{margin:0}
@media (max-width:560px){
  .flow__bar{padding:12px 14px}
  .flow__dots{display:none}
  .flow__title{font-size:.75rem}
  .formula{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:28px}
  .formula__op{display:none}
  .formula__item{min-width:0;width:auto;padding:14px 8px}
  .formula__val{font-size:1.375rem}
  .formula__lbl{font-size:.75rem}
  .formula__lbl br{display:none}
  .calc__step legend .opt{white-space:nowrap}
  .calc__hint{margin-inline-start:0}
}
.alert ul{list-style:disc}
.alert .linkbtn{text-align:start;color:#5E1019;font-weight:600;line-height:1.45}
.alert .linkbtn:hover{color:var(--error)}

/* ==========================================================
   V2 – Logo, Förderung, Schnittstellen, Preise, Accelerator, Recht
   ========================================================== */
/* EcomFix-Logo */
.brand{gap:10px;align-items:center;color:#111}
.brand .logo{height:30px;width:auto;flex:none}
.brand__by{margin-top:0;padding-inline-start:10px;border-inline-start:1px solid var(--line);line-height:1.2;font-size:.6875rem}
.logo--on-dark{color:#fff}
.logo--on-dark .brand__by{border-color:rgba(255,255,255,.2)}
@media (max-width:420px){.brand .logo{height:24px}.brand__by{display:none}}

/* Marken-Logos */
.lg{display:inline-block;height:28px;background:left center/contain no-repeat;flex:none;vertical-align:middle}
.lg--stripe{height:24px}
.lg--billbee{height:26px}
.lg--lp{height:34px}
.wm{display:inline-flex;align-items:baseline;gap:5px;height:28px;align-items:center;font-weight:800;letter-spacing:-.01em;color:var(--ink);font-size:1.1875rem;white-space:nowrap;line-height:1}
.wm i{font-style:normal;font-weight:500;color:var(--muted)}
.wm--datev{letter-spacing:.06em;font-weight:850}
.wm--sevdesk{font-weight:700;letter-spacing:-.02em;text-transform:lowercase}
.wm--agenda{letter-spacing:.08em;text-transform:uppercase;font-weight:750}

/* Förder-Kennzeichnung Hero */
.fund-flag{display:inline-flex;align-items:center;gap:10px;padding:5px 14px 5px 5px;border-radius:999px;background:#FFF4D6;border:1px solid #F5D78A;color:var(--ink);text-decoration:none;font-size:.875rem;line-height:1.3;box-shadow:0 8px 22px -14px rgba(160,110,0,.6);transition:transform .2s var(--ease),box-shadow .2s}
.fund-flag:hover{color:var(--ink);transform:translateY(-1px);box-shadow:0 12px 26px -14px rgba(160,110,0,.7)}
.fund-flag__tag{display:inline-flex;align-items:center;gap:6px;background:var(--ink);color:#FFD677;border-radius:999px;padding:5px 11px;font-weight:800;font-size:.75rem;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.fund-flag__tag svg.ico{width:15px;height:15px;stroke-width:2.4}
.fund-flag b{font-weight:750}
.fund-flag>svg.ico{width:16px;height:16px;color:var(--warn-ink)}
.hero h1{margin-top:22px}
.stamp{position:absolute;left:-30px;top:-34px;z-index:2;width:128px;height:128px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;text-decoration:none;background:radial-gradient(circle at 30% 25%,#FFE08A,#FFBF47 60%,#F2A81C);color:#2B2F32;box-shadow:0 20px 40px -18px rgba(160,100,0,.7),inset 0 0 0 4px rgba(255,255,255,.45);transform:rotate(-10deg);transition:transform .25s var(--ease)}
.stamp:hover{color:#2B2F32;transform:rotate(-4deg) scale(1.04)}
.stamp__pre,.stamp__post{font-size:.75rem;font-weight:800;text-transform:uppercase;letter-spacing:.08em;line-height:1}
.stamp__val{font-size:2.125rem;font-weight:900;letter-spacing:-.04em;line-height:1.05}
@media (max-width:1180px){.stamp{left:-8px}}
@media (max-width:560px){.stamp{width:96px;height:96px;left:auto;right:-4px;top:-30px}.stamp__val{font-size:1.5rem}.stamp__pre,.stamp__post{font-size:.625rem}}

/* Förderband */
.fundband{position:relative;overflow:hidden;background:linear-gradient(120deg,#22272A 0%,#2B2F32 50%,#173C49 130%);color:#fff;padding-block:clamp(48px,6vw,80px)}
.fundband::before{content:"";position:absolute;right:-120px;top:-160px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(255,191,71,.22),transparent 62%);pointer-events:none}
.fundband__grid{position:relative;display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:20px;align-items:stretch}
.fundband .eyebrow{color:#FFD677}
.fundband .eyebrow::before{background:#FFBF47}
.fundband h2{color:#fff;margin-top:14px}
.fundband__intro p{margin-top:14px;color:#C5CED2;max-width:460px}
.fundband__card{border-radius:var(--radius-lg);padding:28px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column}
.fundband__card--hl{background:linear-gradient(160deg,rgba(255,191,71,.22),rgba(255,191,71,.06));border-color:rgba(255,191,71,.5)}
.fundband__val{font-size:clamp(3rem,2rem + 3vw,4.5rem);font-weight:900;letter-spacing:-.05em;line-height:1;color:#fff}
.fundband__card--hl .fundband__val{color:#FFD677}
.fundband__card h3{color:#fff;font-size:1.125rem;margin-top:10px}
.fundband__card p{margin-top:10px;font-size:.875rem;color:#AEB9BE;line-height:1.55}
.fundband__note{grid-column:1/-1;font-size:.8125rem;color:#AEB9BE;line-height:1.5;margin-top:6px;max-width:980px}
@media (max-width:960px){.fundband__grid{grid-template-columns:1fr 1fr}.fundband__intro{grid-column:1/-1}}
@media (max-width:560px){.fundband__grid{grid-template-columns:1fr}}

/* Formel: Förderung */
.formula__item--fund{background:#FFF4D6;border-color:#F5D78A}
.formula__item--fund .formula__val{color:#7A5200}
.formula__item--fund .formula__lbl{color:#6B4A00}

/* Logo-Wall Startseite */
.logo-wall{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.logo-tile{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:16px;min-height:104px;padding:18px;border-radius:14px;background:#fff;border:1px solid var(--line);text-decoration:none;color:inherit;transition:transform .2s var(--ease),box-shadow .2s,border-color .2s}
.logo-tile:hover{transform:translateY(-2px);box-shadow:var(--shadow);border-color:#CFE0E6;color:inherit}
.logo-tile>span:last-child{font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.logo-tile .wm{font-size:1.0625rem}
.logo-tile--acc{background:linear-gradient(180deg,#fff,#F7FAFB)}
.logo-wall{min-width:0}
.logo-tile{min-width:0}
@media (min-width:901px){.logo-wall{grid-template-columns:repeat(6,minmax(0,1fr))}.logo-tile{grid-column:span 2}.logo-tile--acc{grid-column:span 3;min-height:92px}}
@media (max-width:640px){.logo-wall{grid-template-columns:1fr 1fr}}

/* Schnittstellen-Karten */
.ifc{display:flex;flex-direction:column;gap:18px;padding:28px;border-radius:var(--radius);background:#FBFBFC;border:1px solid #E6EAEC;text-decoration:none;color:inherit;transition:transform .25s var(--ease),box-shadow .25s,border-color .25s,background .25s}
a.ifc:hover{background:#fff;transform:translateY(-3px);box-shadow:var(--shadow);border-color:#CFE0E6;color:inherit}
.ifc .lg{height:32px}
.ifc .lg--stripe{height:26px}
.ifc p{color:var(--ink-2);font-size:1rem;line-height:1.6;flex:1}
.ifc__foot{display:flex;align-items:center;justify-content:space-between;gap:12px}
.ifc__foot .link-arrow{font-size:.9375rem}
.ifc--acc .wm{font-size:1.375rem;height:32px}
.section--soft .ifc{background:#fff}

/* Preise: Fakten, Beispiele, Belege, Jahresabschluss, Förderung, Bedingungen */
.facts-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.facts-row span{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:#fff;border:1px solid var(--line);font-size:.875rem;font-weight:650;color:var(--ink-2)}
.facts-row svg.ico{width:18px;height:18px;color:var(--teal)}

.ex-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:16px;align-items:stretch}
.ex{position:relative;display:flex;flex-direction:column;gap:14px;padding:22px;border-radius:var(--radius-lg);background:#fff;border:1px solid var(--line);box-shadow:var(--shadow-xs)}
.ex--hl{border-color:var(--ink);box-shadow:var(--shadow);outline:1px solid var(--ink)}
.ex__top{display:flex;justify-content:space-between;align-items:center;gap:8px}
.ex__name{font-size:.8125rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--teal-dark)}
.ex__logos{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;min-height:30px}
.ex__logos .lg{height:20px}
.ex__chips{display:flex;flex-wrap:wrap;gap:6px}
.ex__chips span{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:var(--bg-soft);font-size:.8125rem;font-weight:650;color:var(--ink-2)}
.ex__chips svg.ico{width:14px;height:14px}
.ex__lines{list-style:none;margin:0;padding:12px 0 0;border-top:1px solid var(--line-soft);display:grid;gap:6px;font-size:.875rem}
.ex__lines li{display:flex;justify-content:space-between;gap:10px;color:var(--muted)}
.ex__lines b{color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap}
.ex__price{margin-top:auto;display:flex;flex-direction:column}
.ex__price b{font-size:1.875rem;font-weight:850;letter-spacing:-.03em;line-height:1.1;font-variant-numeric:tabular-nums}
.ex__price span{font-size:.8125rem;color:var(--muted);font-weight:600}
.ex__year{margin:0;padding:12px;border-radius:12px;background:var(--bg-soft);display:grid;gap:6px;font-size:.8125rem}
.ex__year div{display:flex;justify-content:space-between;gap:10px}
.ex__year dt{color:var(--muted)}
.ex__year dd{margin:0;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap}
.ex__year .hl dd{color:#7A5200}
.ex--ind{background:var(--dark);border-color:var(--dark);color:#fff}
.ex--ind .ex__name{color:#8FDDF6}
.ex--ind .ex__logos{filter:brightness(0) invert(1);opacity:.85}
.ex--ind .ex__chips span{background:rgba(255,255,255,.08);color:#DDE4E7}
.ex__txt{font-size:.875rem;color:#C5CED2;line-height:1.5}
.ex--ind .ex__price b{font-size:1.375rem;color:#fff}

.tiers{list-style:none;margin:0;padding:24px;display:grid;grid-template-columns:repeat(5,1fr);gap:12px;align-items:end;min-height:300px;border-radius:var(--radius-lg);background:var(--bg-soft);border:1px solid var(--line)}
.tier{display:flex;flex-direction:column;justify-content:flex-end;gap:4px;height:100%;text-align:center}
.tier__bar{display:block;height:var(--h);min-height:40px;border-radius:12px 12px 6px 6px;background:linear-gradient(180deg,var(--cyan-200),var(--cyan));margin-bottom:10px}
.tier--inc .tier__bar{background:linear-gradient(180deg,#5E666B,var(--ink))}
.tier b{font-size:1rem;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
.tier span:last-child{font-size:.75rem;color:var(--muted);line-height:1.3}
@media (max-width:560px){.tiers{grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;padding:14px;min-height:240px}.tier b{font-size:.8125rem;white-space:normal}.tier span:last-child{font-size:.6875rem}}

.ja-table thead th{background:var(--dark);color:#fff;border:0}
.ja-table tbody tr:nth-child(even){background:#FAFCFC}
.ja-table td,.ja-table th{white-space:nowrap}
.pkg{display:inline-flex;align-items:center;gap:8px;font-weight:750}
.pkg::before{content:"";width:10px;height:10px;border-radius:3px;background:var(--cyan)}
.pkg--lite::before{background:#A8E2F7}.pkg--startup::before{background:#6FD0F0}.pkg--basic::before{background:var(--cyan)}.pkg--plus::before{background:#0E97C4}
.pkg--premium::before{background:var(--teal)}.pkg--scale::before{background:#065E7C}.pkg--enterprise::before{background:var(--ink)}.pkg--platinum::before{background:linear-gradient(135deg,#FFBF47,#F2A81C)}
.stb{display:flex;gap:18px;align-items:flex-start;padding:24px;border-radius:var(--radius);background:#fff;border:1px solid var(--line)}
.stb h3{font-size:1.125rem}
.stb p{margin-top:8px;color:var(--muted);font-size:.9688rem}
.stb .ic-box{flex:none}

.fund-cards{display:grid;grid-template-columns:1fr 1fr;gap:20px;max-width:920px;margin-inline:auto}
.fund-card{padding:32px;border-radius:var(--radius-lg);background:#fff;border:1px solid var(--line);box-shadow:var(--shadow-xs)}
.fund-card--hl{background:linear-gradient(160deg,#FFF4D6,#fff 70%);border-color:#F5D78A}
.fund-card__val{display:block;font-size:clamp(3rem,2rem + 3vw,4.25rem);font-weight:900;letter-spacing:-.05em;line-height:1;color:var(--ink)}
.fund-card--hl .fund-card__val{color:#7A5200}
.fund-card h3{margin-top:10px;font-size:1.25rem}
.fund-card p{margin-top:10px;color:var(--muted);font-size:.9375rem}
@media (max-width:640px){.fund-cards{grid-template-columns:1fr}}

.terms{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.terms>div{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:14px;align-items:center;padding:18px;border-radius:var(--radius);background:#fff;border:1px solid var(--line)}
.terms .ic-box{grid-row:span 2;width:44px;height:44px}
.terms b{font-size:.9688rem}
.terms span:last-child{font-size:.8125rem;color:var(--muted);line-height:1.4}
@media (max-width:960px){.terms{grid-template-columns:1fr 1fr}}
@media (max-width:560px){.terms{grid-template-columns:1fr}}

/* Accelerator */
.acc-steps{list-style:none;margin:0;padding:0;display:grid;gap:12px;counter-reset:none}
.acc-steps li{display:grid;grid-template-columns:52px 1fr;gap:16px;align-items:center;padding:16px 18px;border-radius:var(--radius);background:#fff;border:1px solid var(--line);box-shadow:var(--shadow-xs)}
.acc-steps li>span{width:52px;height:52px;border-radius:14px;display:grid;place-items:center;font-weight:850;font-size:1.0625rem;background:var(--ink);color:var(--cyan);font-variant-numeric:tabular-nums}
.acc-steps b{font-size:1.0625rem}
.acc-steps p{font-size:.9063rem;color:var(--muted);margin-top:2px;line-height:1.45}
.acc-steps--dark li{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12);box-shadow:none}
.acc-steps--dark li>span{background:var(--cyan);color:#1E2326}
.acc-steps--dark b{color:#fff}
.acc-steps--dark p{color:#C5CED2}
.subhero--accel{background:linear-gradient(125deg,#22272A,#2B2F32 55%,#15414F 130%);color:#fff}
.subhero--accel::after{opacity:.08}
.subhero--accel h1{color:#fff}
.subhero--accel .lead{color:#C5CED2}
.subhero--accel .eyebrow{color:#8FDDF6}
.subhero--accel .crumbs a,.subhero--accel .crumbs{color:#AEB9BE}
.shops-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap}
.filter{display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:#fff;border:1px solid var(--line)}
.filter button{border:0;background:transparent;font:inherit;font-size:.9063rem;font-weight:650;color:var(--ink-2);padding:8px 16px;border-radius:999px;cursor:pointer;min-height:40px}
.filter button:hover{background:var(--bg-soft)}
.filter button[aria-pressed="true"]{background:var(--ink);color:#fff}
.filter button:focus-visible{outline:0;box-shadow:0 0 0 3px var(--focus),0 0 0 6px var(--ink)}
.shops{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
@media (max-width:1000px){.shops{grid-template-columns:1fr 1fr}}
@media (max-width:640px){.shops{grid-template-columns:1fr}}
.shop{display:flex;flex-direction:column;gap:12px;padding:24px;border-radius:var(--radius-lg);background:#fff;border:1px solid var(--line);box-shadow:var(--shadow-xs);transition:transform .25s var(--ease),box-shadow .25s}
.shop:hover{transform:translateY(-3px);box-shadow:var(--shadow)}
.shop__top{display:flex;justify-content:space-between;align-items:center}
.shop h3{font-size:1.1875rem;margin-top:4px}
.shop__name{font-size:.875rem}
.shop__logos{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;padding:12px 0;border-block:1px solid var(--line-soft)}
.shop__logos .lg{height:20px}
.shop__phases{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;font-size:.6875rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.shop__phases li{padding-top:10px;border-top:4px solid var(--line-soft);text-align:start;overflow:hidden;text-overflow:ellipsis}
.shop__phases li.done{border-color:var(--cyan);color:var(--ink-2)}
.shop__phases li.cur{border-color:var(--ink);color:var(--ink)}
.shop__meta{margin:0;display:grid;gap:6px;font-size:.875rem}
.shop__meta div{display:flex;justify-content:space-between;gap:12px}
.shop__meta dt{color:var(--muted)}
.shop__meta dd{margin:0;font-weight:650;text-align:end}

/* Leistungen: drei Spalten */
.limits--3{grid-template-columns:repeat(3,1fr)}
@media (max-width:960px){.limits--3{grid-template-columns:1fr}}
.limit--opt{border-color:var(--cyan-100);background:linear-gradient(180deg,var(--cyan-50),#fff)}
.limit--opt h3,.limit--opt li svg.ico{color:var(--teal)}
.limit--opt h3 span,.limit--out h3 span{color:var(--ink)}
.matrix td .dotc+.muted{margin-inline:8px;font-size:.875rem}

/* Rechner V2 */
.seg-opts--3{grid-template-columns:repeat(3,1fr)}
@media (max-width:560px){.seg-opts--3{grid-template-columns:1fr}}
.opt-card--sub span{flex-direction:column;gap:2px;min-height:64px;line-height:1.25}
.opt-card--sub span::before{position:absolute;left:12px;top:12px}
.opt-card--sub b{font-weight:750}
.opt-card--sub small{font-size:.8125rem;color:var(--muted);font-weight:600}
.opt--fund{background:#FFF4D6!important;color:#7A5200!important}
.range__scale--rc span:nth-child(2){left:16.67%}.range__scale--rc span:nth-child(3){left:33.33%}.range__scale--rc span:nth-child(4){left:50%}
.range__scale--rc span:nth-child(5){left:66.67%}.range__scale--rc span:nth-child(6){left:83.33%}
.range__scale--rc span:nth-child(2){font-weight:700;color:var(--teal-dark)}
@media (max-width:560px){.range__scale--rc span:nth-child(3),.range__scale--rc span:nth-child(5){display:none}}
.note--fund{background:#FFF8E6;color:#6B4A00;border-color:#F5D78A}
.calc .note--warn{margin-top:12px}
.result__from{font-size:1.375rem;font-weight:700;color:#C5CED2;align-self:flex-end;margin-bottom:6px}
.result__lines dt{display:flex;align-items:center;gap:8px}
.sw{display:inline-block;width:10px;height:10px;border-radius:3px;flex:none}
.sw--base{background:#fff}.sw--ch{background:var(--cyan)}.sw--rc{background:#8FDDF6}.sw--ja{background:#5B8FA3}.sw--stb{background:transparent;border:1.5px dashed #AEB9BE}
.sw--fund{background:repeating-linear-gradient(135deg,#FFBF47 0 4px,#E9A62B 4px 8px)}
.result .total dt{padding-inline-start:18px}
.year{margin-top:20px;padding:16px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}
.year__head{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:.8125rem;color:#C5CED2}
.year__head span{display:inline-flex;align-items:center;gap:6px}
.year__head svg.ico{width:16px;height:16px}
.year__head b{font-size:1.125rem;color:#fff;font-variant-numeric:tabular-nums;white-space:nowrap}
.year__bar{position:relative;display:flex;height:18px;border-radius:9px;overflow:hidden;margin-top:12px;background:rgba(255,255,255,.1)}
.year__bar .seg{height:100%;transition:width .4s var(--ease)}
.seg--base{background:#fff}.seg--ch{background:var(--cyan)}.seg--rc{background:#8FDDF6}.seg--ja{background:#5B8FA3}
.year__fund{position:absolute;left:0;top:0;bottom:0;width:0;background:repeating-linear-gradient(135deg,rgba(255,191,71,.92) 0 6px,rgba(233,166,43,.92) 6px 12px);transition:width .4s var(--ease);box-shadow:2px 0 0 #2B2F32}
.year__legend{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:10px;font-size:.75rem;color:#AEB9BE}
.year__legend span{display:inline-flex;align-items:center;gap:6px}
.year__lines{margin:14px 0 0;display:grid;gap:8px;font-size:.9063rem}
.year__lines div{display:flex;justify-content:space-between;gap:12px}
.year__lines dt{color:#C5CED2}
.year__lines dd{margin:0;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap}
.year__lines .fund dd{color:#FFD677}
.year__lines .own{padding-top:8px;border-top:1px dashed rgba(255,255,255,.18)}
.year__lines .own dt,.year__lines .own dd{color:#fff;font-weight:800}
.year__lines .own dd{font-size:1.125rem}
.year__lines .sub{font-size:.8125rem}
.year__hint{margin-top:12px;font-size:.8125rem;color:#C5CED2;line-height:1.45}
.quotas{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.quotas .quota{margin-top:0}
@media (max-width:400px){.quotas{grid-template-columns:1fr}}
.result .fine{color:#AEB9BE;margin-top:14px}
.result .btn{margin-top:18px}

/* Analyse-Seite */
.addr{font-style:normal;margin-top:12px;color:var(--ink-2);font-size:.9688rem;line-height:1.6}

/* Recht */
.legal-layout{display:grid;grid-template-columns:minmax(0,1fr) 240px;gap:48px;align-items:start}
@media (max-width:900px){.legal-layout{grid-template-columns:1fr}.legal-aside{order:-1}}
.legal-aside{position:sticky;top:100px}
.legal-nav{display:grid;gap:4px;padding:10px;border-radius:var(--radius);background:var(--bg-soft);border:1px solid var(--line)}
.legal-nav a{display:block;padding:10px 14px;border-radius:10px;text-decoration:none;color:var(--ink-2);font-weight:650;font-size:.9375rem}
.legal-nav a:hover{background:#fff;color:var(--ink)}
.legal-nav a[aria-current="page"]{background:#fff;color:var(--ink);box-shadow:var(--shadow-xs)}
@media (max-width:900px){.legal-aside{position:static}.legal-nav{display:flex;flex-wrap:wrap}}
.legal h3{font-size:1.0625rem;margin-top:24px}
.legal a{overflow-wrap:anywhere}
.legal-box{margin-top:20px;padding:20px 22px;border-radius:var(--radius);background:var(--cyan-50);border:1px solid var(--cyan-100)}
.legal-box h3{margin-top:0}
.legal-box p{margin-top:8px}
.ds-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:36px}
.ds-facts div{display:grid;gap:2px;padding:16px;border-radius:var(--radius);background:#fff;border:1px solid var(--line)}
.ds-facts svg.ico{width:22px;height:22px;color:var(--teal);margin-bottom:6px}
.ds-facts b{font-size:.9688rem}
.ds-facts span{font-size:.8125rem;color:var(--muted)}
@media (max-width:640px){.ds-facts{grid-template-columns:1fr}}
.agb-list{list-style:none;margin:0;padding:0;counter-reset:agb;display:grid;gap:4px}
.agb-list li{counter-increment:agb;display:grid;grid-template-columns:44px 1fr;column-gap:16px;padding:18px 0;border-bottom:1px solid var(--line-soft)}
.agb-list li::before{content:"§ " counter(agb);grid-row:span 2;font-weight:800;color:var(--teal);font-size:.9375rem;padding-top:2px}
.agb-list h2{margin-top:0!important;font-size:1.125rem}
.agb-list p{margin-top:6px}

/* Footer V2 */
.footer .brand .logo{height:28px}
.footer__addr{font-style:normal;margin-top:16px;font-size:.875rem;line-height:1.6;color:#AEB9BE}
.footer__addr a{font-size:.875rem}
.footer__fine{margin-top:40px;font-size:.75rem;line-height:1.55;color:#8E9A9F;max-width:980px}
.footer__bottom{margin-top:24px}

/* Mobile-Feinschliff V2 */
@media (max-width:640px){
  .fund-flag{border-radius:16px;align-items:flex-start;padding:6px 10px 6px 6px}
  .fund-flag__txt{font-size:.8125rem}
  .fund-flag>svg.ico{display:none}
  .ex__price b{font-size:1.625rem}
  .ja-table td,.ja-table th{white-space:normal}
  .logo-tile{min-height:88px;padding:14px}
  .logo-tile .lg{height:22px}
}

/* V2 Feinschliff */
.hero h1{font-size:clamp(2rem,1.2rem + 2.6vw,3.125rem)}
@media (min-width:1001px){.formula{flex-wrap:nowrap}.formula__item{flex:1 1 0;min-width:0;padding:18px 14px}.formula__item--main{flex:1.5 1 0}.formula__val{font-size:clamp(1.5rem,1rem + 1.2vw,2.125rem)}}
.quotas .quota__head{flex-direction:column;gap:2px}
.opt-card--sub span{padding-inline:30px}
.opt-card--sub span::before{left:12px;top:50%;margin-top:-4px}
.fundband__ex{margin-top:auto;padding-top:18px;font-size:.8125rem;color:#DDE4E7;border-top:1px solid rgba(255,255,255,.12)}
.fundband__ex b{color:#fff;font-variant-numeric:tabular-nums}
.fundband__card--hl .fundband__ex b{color:#FFD677}
.fundband__card p.fundband__ex{color:#DDE4E7}
.ex-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
@media (max-width:1000px){.ex-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:600px){.ex-grid{grid-template-columns:1fr}}
.ex--ind{grid-column:1/-1;display:grid;grid-template-columns:auto 1fr auto auto;align-items:center;gap:16px 28px}
.ex--ind .ex__top,.ex--ind .ex__logos,.ex--ind .ex__chips{min-height:0}
.ex--ind .ex__price{margin-top:0}
.ex--ind .btn{width:auto}
@media (max-width:1000px){.ex--ind{grid-template-columns:1fr 1fr}.ex--ind .ex__txt,.ex--ind .btn{grid-column:1/-1}}
@media (max-width:600px){.ex--ind{grid-template-columns:1fr}}
.tier{display:grid;grid-template-rows:1fr auto auto;justify-items:stretch}
.tier__bar{align-self:end}
.tier span:last-child{min-height:2.7em}
.terms>div{align-content:center;row-gap:2px}
.terms b{align-self:end}
.terms span:last-child{align-self:start}

.shop__phase p{margin-top:8px;font-size:.8125rem;color:var(--muted)}
.shop__phase b{color:var(--ink)}
.shop__phases li{padding-top:0;height:6px;border-top:0;border-radius:4px;background:var(--line-soft)}
.shop__phases li.done{background:var(--cyan)}
.shop__phases li.cur{background:var(--ink)}

@media (max-width:640px){
  .formula{grid-template-columns:1fr 1fr}
  .formula__item--main{grid-column:1/-1}
  .price-pill{flex-direction:column;align-items:flex-start;border-radius:18px;padding:12px 16px 12px 12px;gap:8px}
  .flow .status{display:none}
  .range__scale--rc span:nth-child(6){display:none}
}
@media (min-width:721px) and (max-width:1000px){.formula__item{min-width:0;flex:1 1 40%}.formula__op{display:none}}
.result .btn{white-space:normal;text-align:center;line-height:1.3;padding-block:12px;height:auto}
@media (max-width:640px){.formula__item--fund{grid-column:1/-1}}

/* ===== V3: Bestellstaffel, Accelerator-Vorteil, Kanal-Details, Zahlungsanbieter ===== */
.range__scale--or span:nth-child(2){left:20%}.range__scale--or span:nth-child(3){left:40%}.range__scale--or span:nth-child(4){left:60%}.range__scale--or span:nth-child(5){left:80%}
@media (max-width:560px){.range__scale--or span:nth-child(2),.range__scale--or span:nth-child(4){display:none}}
.sw--or{background:#1F8FB5}.seg--or{background:#1F8FB5}
.tiers--or{grid-template-columns:repeat(7,1fr)}
@media (max-width:560px){.tiers--or{grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;padding:12px}.tiers--or .tier b{font-size:.6875rem}}
.tier--ind .tier__bar{background:repeating-linear-gradient(135deg,#E3E8EA 0 6px,#F1F4F5 6px 12px);border:1px dashed #B9C3C7}
.tier-wrap{display:grid;gap:28px}
/* Wortmarken (Platzhalter bis zur offiziellen Logodatei) */
.wm--adyen{color:#0ABF53;font-weight:800;letter-spacing:-.03em;text-transform:lowercase}
.wm--mollie{font-weight:700;letter-spacing:-.02em;text-transform:lowercase}
.wm--gocardless{font-weight:700;letter-spacing:-.02em}
.wm--paypal{color:#003087;font-style:italic;font-weight:800}
.wm--kaufland{color:#E10915;font-weight:800}
.wm--otto{color:#E3000F;font-weight:900;letter-spacing:.04em}
.wm--woocommerce{color:#7F54B3;font-weight:800;letter-spacing:-.02em}
.wm--etsy{color:#F1641E;font-family:Georgia,"Times New Roman",serif;font-weight:700;letter-spacing:-.01em}
.wm--datev{color:#00A651}
/* "+ weitere" Kachel */
.logo-tile--more{background:var(--bg-soft);border-style:dashed;justify-content:center}
.logo-tile--more b{font-size:1.5rem;font-weight:800;color:var(--teal-dark);line-height:1}
@media (min-width:901px){.logo-tile--more{grid-column:span 6;min-height:0;flex-direction:row;align-items:center;justify-content:center;padding:12px 18px}}
/* Kanal-Details */
.chd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px}
.chd{display:flex;flex-direction:column;gap:16px;padding:24px;border-radius:var(--radius-lg);background:#fff;border:1px solid var(--line);box-shadow:var(--shadow-xs)}
.chd__top{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:34px}
.chd__top .lg{height:30px}
.chd__type{display:inline-block;font-size:.75rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--muted)}
.ifc .chd__type{margin-top:-4px}
.chd__way{margin:0;padding:12px 14px;border-radius:10px;background:var(--bg-soft)}
.chd__way dt{font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
.chd__way dd{margin:4px 0 0;font-size:.9375rem;line-height:1.45}
.chd__list{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.chd__list li{display:flex;gap:8px;align-items:flex-start;font-size:.9375rem;line-height:1.4}
.chd__list .ico{flex:none;width:18px;height:18px;margin-top:2px;color:var(--teal-dark)}
.chd__price{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:.875rem;color:var(--ink-2);padding-top:12px;border-top:1px solid var(--line-soft)}
.chd .ifc__foot{margin-top:auto;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
/* Accelerator-Banner */
.accel-banner{display:grid;grid-template-columns:auto 1fr auto;gap:20px;align-items:center;padding:22px 26px;border-radius:var(--radius-lg);
  background:linear-gradient(120deg,#1E2A30 0%,#23414D 60%,#1F5A6B 100%);color:#fff;box-shadow:var(--shadow-sm,0 8px 24px rgba(0,0,0,.12))}
.accel-banner__ic{display:grid;place-items:center;width:52px;height:52px;border-radius:14px;background:rgba(255,255,255,.1);color:#7FD6F2}
.accel-banner__ic .ico{width:26px;height:26px}
.accel-banner__eyebrow{display:inline-block;font-size:.75rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#FFBF47}
.accel-banner p{margin:4px 0 2px;font-size:1.0625rem;line-height:1.45;color:#E8EEF0}
.accel-banner p b{color:#fff}
.accel-banner__fine{font-size:.8125rem;color:#AFC2C9}
@media (max-width:760px){.accel-banner{grid-template-columns:auto 1fr}.accel-banner .btn{grid-column:1/-1;justify-self:start}}
.tiers--or{grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;padding:20px 16px}
.tiers--or .tier b{font-size:.8125rem;white-space:nowrap}
.tiers--or .tier span:last-child{font-size:.6875rem}
@media (min-width:901px){.formula__item{min-width:0;flex:1 1 0;padding:20px 18px}.formula__item--main{flex:1.5 1 0}.formula__val{white-space:nowrap}}
.chd--more{justify-content:center;align-items:flex-start;background:var(--bg-soft);border-style:dashed;box-shadow:none}
.chd--more h3{margin:0}
.chd--more p{margin:0;color:var(--ink-2)}
@media (min-width:901px){.formula__item{flex:1 1 auto}.formula__val{font-size:clamp(1.5rem,2.1vw,1.875rem)}}
.tiers--or .tier span:last-child{font-size:.75rem}
@media (min-width:901px){.formula__item{flex:0 1 auto;min-width:max-content}.formula__item--main{flex:1 1 0;min-width:0}}
@media (min-width:1180px){.chd-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.chd{padding:20px}}
.chd__top{flex-wrap:wrap;row-gap:6px}.chd .wm{font-size:1.1875rem}
@media (max-width:560px){
  .formula{grid-template-columns:1fr 1fr}
  .formula__item--main{grid-column:1/-1}
  .formula__item--fund{grid-column:auto}
  .tiers--or{grid-template-columns:1fr;min-height:0;gap:8px;padding:16px}
  .tiers--or .tier{display:grid;grid-template-columns:78px 1fr 92px;grid-template-rows:auto;grid-template-areas:"rng bar price";align-items:center;gap:10px;height:auto;text-align:left}
  .tiers--or .tier__bar{grid-area:bar;height:14px;min-height:0;width:var(--h);margin:0;border-radius:6px;align-self:center}
  .tiers--or .tier b{grid-area:price;font-size:.8125rem;text-align:right}
  .tiers--or .tier span:last-child{grid-area:rng;min-height:0;font-size:.75rem}
}
```

## Anhang B – EcomFix-Logo (SVG)

Logo nie verzerren, umfärben oder mit Effekten versehen. Auf dunklem Grund wird der Schriftteil weiß (`color:#fff`), das blaue „FIX“-Feld bleibt.

```html
<a class="brand" href="/" aria-label="EcomFix by PlusFix – zur Startseite">
<svg class="logo" viewBox="80 60 856 190" role="img" aria-label="EcomFix"><title>EcomFix</title>
<g fill="currentColor"><path d="M87 95H180V120H117V142H170V168H117V193H180V220H87Z"/><path d="M425 95H458L487 145L516 95H549V220H519V152L487 198L454 152V220H425Z"/></g>
<g fill="none" stroke="currentColor" stroke-width="29"><path d="M272 128A41 50 0 1 0 272 186"/><ellipse cx="356.5" cy="157" rx="47" ry="50"/></g>
<path fill="#4AA3D9" d="M564 141H594V171H564Z"/><path fill="#4AA3D9" d="M591 65H929V245H591Z"/>
<g fill="#fff"><path d="M620 93H647V220H620Z"/><path d="M660 93H701V123H672Q660 123 660 111Z"/><path d="M591 141H701V171H591Z"/><path d="M729 93H757V220H729Z"/></g>
<path stroke="#fff" stroke-width="28" d="M788.5 103L895.5 210M896.5 103L789.5 210"/></svg>
<span class="brand__by">by PlusFix</span></a>
```

## Anhang C – Icon-Sprite

Einmal direkt nach `<body>` einfügen, dann per `<use href="#i-NAME"/>` verwenden.

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
    <symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
    <symbol id="i-cart" viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.5L21 8H6"/></symbol>
    <symbol id="i-receipt" viewBox="0 0 24 24"><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/></symbol>
    <symbol id="i-card" viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/></symbol>
    <symbol id="i-file" viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></symbol>
    <symbol id="i-tag" viewBox="0 0 24 24"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.4"/></symbol>
    <symbol id="i-scale" viewBox="0 0 24 24"><path d="M12 3v18M7 21h10M4 7h16M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z"/></symbol>
    <symbol id="i-list" viewBox="0 0 24 24"><path d="M10 6h11M10 12h11M10 18h11"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/></symbol>
    <symbol id="i-folder" viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></symbol>
    <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></symbol>
    <symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 13.5a7 7 0 0 1 4 6.5"/></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/></symbol>
    <symbol id="i-plug" viewBox="0 0 24 24"><path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/></symbol>
    <symbol id="i-trend" viewBox="0 0 24 24"><path d="M3 17 9 11l4 4 8-8"/><path d="M14 7h7v7"/></symbol>
    <symbol id="i-building" viewBox="0 0 24 24"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2 21h20M8 7h4M8 11h4M8 15h4"/></symbol>
    <symbol id="i-store" viewBox="0 0 24 24"><path d="M3 9 5 4h14l2 5M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v9h14v-9M10 21v-5h4v5"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></symbol>
    <symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></symbol>
    <symbol id="i-alert" viewBox="0 0 24 24"><path d="M10.3 4 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4M12 17h.01"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></symbol>
    <symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></symbol>
    <symbol id="i-chat" viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></symbol>
    <symbol id="i-calc" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></symbol>
    <symbol id="i-loop" viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/></symbol>
    <symbol id="i-euro" viewBox="0 0 24 24"><path d="M17 6.5A7 7 0 1 0 17 17.5M4 10h9M4 14h9"/></symbol>
    <symbol id="i-handshake" viewBox="0 0 24 24"><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2M14 14l2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a5 5 0 0 1 6 -.8l.4.2a3 3 0 0 0 2 .3L21 6M3 6l1.4-.3a3 3 0 0 1 2 .3l.7.4M3 14l6 6a1.4 1.4 0 0 0 2-2"/></symbol>
    <symbol id="i-flow" viewBox="0 0 24 24"><rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="15" width="6" height="6" rx="1.5"/><path d="M6 9v3a3 3 0 0 0 3 3h6"/></symbol>
    <symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></symbol>
    <symbol id="i-percent" viewBox="0 0 24 24"><path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/></symbol>
    <symbol id="i-rocket" viewBox="0 0 24 24"><path d="M5 15c-1.5 1.3-2 4-2 6 2 0 4.7-.5 6-2M9 18l-3-3a14 14 0 0 1 8-10c2-1 4.5-1.5 7-1.5 0 2.5-.5 5-1.5 7a14 14 0 0 1-10 8z"/><circle cx="15" cy="9" r="1.6"/><path d="M8 13H4l2.5-3.5H11M11 16v4l3.5-2.5V13"/></symbol>
    <symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></symbol>
    <symbol id="i-section" viewBox="0 0 24 24"><path d="M15 5.5A3.5 3.5 0 0 0 9 7c0 3.5 7 3.5 7 7a3 3 0 0 1-2 2.8M9 18.5a3.5 3.5 0 0 0 6-1.5c0-3.5-7-3.5-7-7a3 3 0 0 1 2-2.8"/></symbol>
    <symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></symbol>
  </defs>
</svg>
```
