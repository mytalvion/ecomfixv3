#!/usr/bin/env python3
"""Assembles the EcomFix single-file website from src/ (V2: 159 €, Belege, Jahresabschluss, Förderung, Accelerator)."""
import re, html, json, base64, math
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
OUT = ROOT / "index.html"

# ------------------------------------------------------------------ Unternehmen (Quelle: plusfix.de/impressum)
COMPANY = dict(
    name="PlusFix GmbH", street="Rosenthaler Straße 72A", zip="10119", city="Berlin", country="Deutschland",
    email="info@plusfix.de", phone="+49 30 75438299", phone_href="+493075438299",
    ceo="David Städter", court="Amtsgericht Potsdam", hrb="HRB 40448 P",
    vat="DE456916909",  # Quelle: PlusFix-Rechnung 2026-10185-00001 (easybill)
    insurer="Hiscox SA, Niederlassung für Deutschland", insurer_addr="Bernhard-Wicki-Str. 3, 80636 München",
)

# Live-Domain (z. B. "https://www.ecomfix.de"). Leer = Staging: noindex, kein Canonical (SEO-Skill: Staging auf noindex halten).
SITE_URL = ""

# ------------------------------------------------------------------ Preise
BASE, PER_CHANNEL = 159, 29.90
JA = [  # PlusFix Jahresabschlussservice (Vorgabe Kunde)
    ("lite", "Lite", "0 – 10.000 €", 19, 228, False),
    ("startup", "Startup", "10.001 – 25.000 €", 29, 348, False),
    ("basic", "Basic", "25.001 – 100.000 €", 59, 708, False),
    ("plus", "Plus", "100.001 – 250.000 €", 99, 1188, False),
    ("premium", "Premium", "250.001 – 500.000 €", 149, 1788, False),
    ("scale", "Scale", "500.001 – 750.000 €", 199, 2388, False),
    ("enterprise", "Enterprise", "750.001 – 1.500.000 €", 299, 3588, False),
    ("platinum", "Platinum", "über 1.500.000 €", 399, 4788, True),
]
STATES = [("BW", "Baden-Württemberg", "alt"), ("BY", "Bayern", "alt"), ("BE", "Berlin", "alt"), ("BB", "Brandenburg", "neu"),
          ("HB", "Bremen", "alt"), ("HH", "Hamburg", "alt"), ("HE", "Hessen", "alt"), ("MV", "Mecklenburg-Vorpommern", "neu"),
          ("NI", "Niedersachsen", "alt"), ("NW", "Nordrhein-Westfalen", "alt"), ("RP", "Rheinland-Pfalz", "alt"), ("SL", "Saarland", "alt"),
          ("SN", "Sachsen", "neu"), ("ST", "Sachsen-Anhalt", "neu"), ("SH", "Schleswig-Holstein", "alt"), ("TH", "Thüringen", "neu")]


def receipt_cost(n):
    if n <= 500:
        return 0
    blocks = math.ceil((n - 500) / 500)
    return round(24.90 + (blocks - 1) * 25, 2)


ORDER_TIERS = [(2500, 0), (5000, 4.90), (10000, 9.90)]


def order_cost(n):
    for lim, c in ORDER_TIERS:
        if n <= lim:
            return c
    return round(9.90 + math.ceil((n - 10000) / 5000) * 4.90, 2)


def order_limit(n):
    for lim, c in ORDER_TIERS:
        if n <= lim:
            return lim
    return 10000 + math.ceil((n - 10000) / 5000) * 5000


def de(n, dec=None):
    """German number format; decimals only when needed."""
    if dec is None:
        dec = 0 if abs(n - round(n)) < 1e-9 else 2
    s = f"{n:,.{dec}f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return s


def eur(n):
    return de(n) + "&nbsp;€"


def icon(name, cls=""):
    c = "ico" + (" " + cls if cls else "")
    return f'<svg class="{c}" aria-hidden="true" focusable="false"><use href="#i-{name}"/></svg>'


# ------------------------------------------------------------------ Logos
BRAND_NAMES = {"amazon": "Amazon", "ebay": "eBay", "shopify": "Shopify", "billbee": "billbee", "stripe": "Stripe", "sumup": "SumUp",
               "adyen": "Adyen", "mollie": "Mollie", "gocardless": "GoCardless", "paypal": "PayPal",
               "kaufland": "Kaufland", "otto": "OTTO", "woocommerce": "WooCommerce", "etsy": "Etsy",
               "datev": "DATEV", "lexware": "Lexware", "sevdesk": "sevdesk", "agenda": "Agenda"}
# Offizielle Logodatei vorhanden (logos/<key>.png) -> Bild; sonst typografische Wortmarke als Platzhalter
LOGO_FILES = {k: v for k, v in BRAND_NAMES.items() if (ROOT / "logos" / f"{k}.png").exists()}
WORDMARKS = {k: v for k, v in BRAND_NAMES.items() if k not in LOGO_FILES}


def logo_css():
    from PIL import Image
    out = []
    for k in LOGO_FILES:
        f = ROOT / "logos" / f"{k}.png"
        w, h = Image.open(f).size
        b = base64.b64encode(f.read_bytes()).decode()
        out.append(f".lg--{k}{{background-image:url(data:image/png;base64,{b});aspect-ratio:{w}/{h}}}")
    return "\n".join(out)


def svg_logo(key, x, y, h):
    from PIL import Image
    f = ROOT / "logos" / f"{key}.png"
    w0, h0 = Image.open(f).size
    w = round(h * w0 / h0, 1)
    b = base64.b64encode(f.read_bytes()).decode()
    return f'<image href="data:image/png;base64,{b}" x="{x}" y="{y}" width="{w}" height="{h}"/>'


def logo(key, cls=""):
    c = (" " + cls) if cls else ""
    if key in LOGO_FILES:
        return f'<span class="lg lg--{key}{c}" role="img" aria-label="{LOGO_FILES[key]}"></span>'
    name = WORDMARKS[key]
    inner = name
    return f'<span class="wm wm--{key}{c}" role="img" aria-label="{name}">{inner}</span>'


ECOMFIX_SVG = '''<svg class="logo{cls}" viewBox="80 60 856 190" role="img" aria-label="EcomFix"><title>EcomFix</title>
<g fill="currentColor"><path d="M87 95H180V120H117V142H170V168H117V193H180V220H87Z"/><path d="M425 95H458L487 145L516 95H549V220H519V152L487 198L454 152V220H425Z"/></g>
<g fill="none" stroke="currentColor" stroke-width="29"><path d="M272 128A41 50 0 1 0 272 186"/><ellipse cx="356.5" cy="157" rx="47" ry="50"/></g>
<path fill="#4AA3D9" d="M564 141H594V171H564Z"/><path fill="#4AA3D9" d="M591 65H929V245H591Z"/>
<g fill="#fff"><path d="M620 93H647V220H620Z"/><path d="M660 93H701V123H672Q660 123 660 111Z"/><path d="M591 141H701V171H591Z"/><path d="M729 93H757V220H729Z"/></g>
<path stroke="#fff" stroke-width="28" d="M788.5 103L895.5 210M896.5 103L789.5 210"/></svg>'''


def brand(dark=False):
    cls = " logo--on-dark" if dark else ""
    return f'''<a class="brand{cls}" href="#start" aria-label="EcomFix by PlusFix – zur Startseite">{ECOMFIX_SVG.replace("{cls}", "")}<span class="brand__by">by PlusFix</span></a>'''


# ------------------------------------------------------------------ Leistungen
SERVICES = [
    ("cart", "Verarbeitung von Verkaufsdaten", "Bestellungen aus allen vereinbarten Kanälen werden strukturiert übernommen.", "Nachvollziehbare Umsätze"),
    ("receipt", "Marktplatzabrechnungen", "Abrechnungen von Amazon, eBay & Co. werden in ihre Positionen zerlegt.", "Übersicht über Abrechnungspositionen"),
    ("card", "Zuordnung von Zahlungen", "Auszahlungen und Zahlungseingänge werden den Vorgängen zugeordnet.", "Transparenz über Zahlungseingänge"),
    ("file", "Laufende Geschäftsvorfälle", "Wir erfassen deine Geschäftsvorfälle kontinuierlich – nicht erst am Jahresende.", "Kontinuierliche Bearbeitung"),
    ("tag", "Zuordnung von Gebühren", "Marktplatz-, Zahlungs- und Versandgebühren werden sauber zugeordnet.", "Nachvollziehbare Verkaufskosten"),
    ("scale", "Kontenabstimmung", "Regelmäßige Abstimmung der Konten deckt Differenzen frühzeitig auf.", "Erkennung von Differenzen"),
    ("list", "Offene Posten", "Offene Vorgänge werden verfolgt und bearbeitet.", "Übersicht über offene Vorgänge"),
    ("folder", "Belege & Beleguploads", "Rechnungen und Gutschriften werden geordnet abgelegt – 500 Belege im Monat inklusive.", "Weniger fehlende Unterlagen"),
    ("user", "Laufende Betreuung", "Ein fester Ansprechpartner kennt dein Unternehmen und deine Abläufe.", "Klarer Ansprechpartner"),
]


def services(mode):
    out = []
    for i, (ic, title, text, benefit) in enumerate(SERVICES, 1):
        if mode == "compact":
            out.append(f'<div class="svc reveal"><span class="ic-box">{icon(ic)}</span><div><h3>{title}</h3><p>{benefit}</p></div></div>')
        else:
            out.append(f'<article class="card card--hover reveal"><span class="card__num">{i:02d}</span><span class="ic-box">{icon(ic)}</span><h3>{title}</h3><p>{text}</p><span class="benefit">{icon("check")} {benefit}</span></article>')
    return "\n".join(out)


# ------------------------------------------------------------------ FAQ
FAQ = [
    ("leistungen", "Leistungen", "layers", [
        ("Was genau übernimmt EcomFix?",
         "<p>EcomFix übernimmt die laufende E-Commerce-Buchhaltung: die Verarbeitung von Verkaufsdaten und Marktplatzabrechnungen, die Zuordnung von Zahlungen und Gebühren, die Kontenabstimmung, die Bearbeitung offener Posten, die Organisation deiner Belege sowie die laufende Betreuung.</p><p>Den verbindlichen Leistungsumfang halten wir in deinem individuellen Angebot fest.</p>", True),
        ("Kann ich auch den Jahresabschluss über PlusFix machen lassen?",
         "<p>Ja. Den <strong>PlusFix Jahresabschlussservice</strong> kannst du optional dazubuchen – ab 19&nbsp;€ netto im Monat, gestaffelt nach deinen Jahreseinnahmen. Den Preis siehst du direkt im Preisrechner.</p><p>Leistungen, die gesetzlich Steuerberatern vorbehalten sind, erbringen ausschließlich dazu befugte Personen.</p><p class=\"todo\">Leistungserbringung Jahresabschluss (Kooperationskanzlei / § 6 StBerG) vor Veröffentlichung rechtlich prüfen.</p>", True),
        ("Was gilt, wenn ein Steuerberater dazukommt?",
         "<p>Für Steuererklärungen, steuerliche Beratung oder wenn du ausdrücklich einen Steuerberater wünschst, richtet sich dessen Vergütung nach der <strong>Steuerberatervergütungsverordnung (StBVV)</strong>. Diese Kosten werden gesondert angeboten und abgerechnet – im Preisrechner kannst du die Option auswählen.</p>", False),
    ]),
    ("preise", "Preise & Förderung", "euro", [
        ("Was kostet EcomFix?",
         "<p>EcomFix kostet <strong>159&nbsp;€ netto im Monat</strong>. Enthalten sind ein frei wählbarer Verkaufskanal, bis zu 2.500 Bestellungen und bis zu 500 Belege pro Monat. Die Vertragslaufzeit beträgt 12 Monate.</p>", True),
        ("Wie werden zusätzliche Verkaufskanäle berechnet?",
         "<p>Jeder weitere Verkaufskanal kostet 29,90&nbsp;€ netto im Monat. Beispiel: Amazon, eBay und Shopify bei 450 Bestellungen und 500 Belegen ergeben 159&nbsp;€ + 2 × 29,90&nbsp;€ = <strong>218,80&nbsp;€ netto monatlich</strong>.</p>", False),
        ("Was kosten zusätzliche Beleguploads?",
         "<p>500 Belege pro Monat sind inklusive. Bis 1.000 Belege kommen 24,90&nbsp;€ hinzu, bis 1.500 Belege 49,90&nbsp;€ – und so weiter in 500er-Schritten.</p>", False),
        ("Welche Förderung ist möglich?",
         "<p>Die Gesamtkosten können gefördert werden: mit <strong>50&nbsp;% in den alten Bundesländern</strong> (inkl. Berlin) und <strong>80&nbsp;% in den neuen Bundesländern</strong> (Brandenburg, Mecklenburg-Vorpommern, Sachsen, Sachsen-Anhalt, Thüringen). Im Preisrechner wählst du dein Bundesland und siehst deinen Eigenanteil.</p><p>Die Förderung setzt die Erfüllung der jeweiligen Fördervoraussetzungen voraus. Wir prüfen deine Förderfähigkeit in der kostenlosen Analyse.</p>", True),
        ("Was kosten mehr als 2.500 Bestellungen?",
         "<p>Bis 2.500 Bestellungen im Monat sind inklusive. Von 2.501 bis 5.000 Bestellungen kommen 4,90&nbsp;€ hinzu, von 5.001 bis 10.000 Bestellungen 9,90&nbsp;€ – danach je weitere 5.000 Bestellungen jeweils 4,90&nbsp;€ mehr. Ab 25.001 Bestellungen im Monat verhandeln wir den Preis individuell.</p><p class=\"todo\">Definition einer abrechnungsrelevanten Bestellung (inkl. Stornos/Erstattungen) festlegen.</p>", False),
        ("Gibt es Preisvorteile im Accelerator-Programm?",
         "<p>Ja. Shops im EcomFix Accelerator-Programm profitieren von weiteren Preisvorteilen. Die Konditionen besprechen wir individuell im Rahmen der kostenlosen Analyse.</p>", False),
        ("Fallen Einrichtungskosten an?",
         "<p>Ob und in welcher Höhe Einrichtungskosten anfallen, weisen wir transparent in deinem individuellen Angebot aus.</p><p class=\"todo\">Entscheidung: Einrichtung inklusive oder kostenpflichtig?</p>", False),
    ]),
    ("systeme", "Schnittstellen & Daten", "plug", [
        ("Welche Verkaufskanäle und Schnittstellen werden unterstützt?",
         "<p>Amazon, eBay und Shopify als Verkaufskanäle sowie Kaufland, OTTO Market, WooCommerce und Etsy nach technischer Prüfung. Bei Zahlungsanbietern und Tools arbeiten wir mit billbee, Stripe, SumUp, Adyen, Mollie und GoCardless. Weitere Marktplätze und Systeme prüfen wir im Rahmen der kostenlosen Analyse.</p>", False),
        ("Kann ich mein bestehendes Buchhaltungssystem behalten?",
         "<p>In der Regel ja. EcomFix ist systemoffen – etwa für DATEV, Lexware, sevdesk oder Agenda. Wir prüfen in der Analyse, wie die Anbindung erfolgen kann: per Schnittstelle oder über regelmäßige Datenimporte.</p>", False),
        ("Welche Daten benötigt PlusFix?",
         "<p>Für die Analyse genügen Eckdaten: Unternehmen, Ansprechpartner, Verkaufskanäle, Bestell- und Belegvolumen und Buchhaltungssystem. Passwörter, Bankzugänge oder vollständige Buchhaltungsunterlagen fragen wir über die Website nie ab.</p>", False),
    ]),
    ("zusammenarbeit", "Zusammenarbeit", "handshake", [
        ("Wie funktioniert die kostenlose Unternehmensanalyse?",
         "<p>Du füllst das kurze Anfrageformular aus. Wir melden uns persönlich, sehen uns deine Kanäle, dein Volumen und deine Systeme an, prüfen deine Förderfähigkeit und erstellen dir anschließend ein individuelles Angebot. Die Analyse ist kostenlos und unverbindlich.</p>", False),
        ("Welche Vertragslaufzeit gilt?",
         "<p>Die Vertragslaufzeit beträgt <strong>12 Monate</strong>. Details zu Verlängerung und Kündigung regeln unsere Allgemeinen Geschäftsbedingungen und dein individuelles Angebot.</p>", True),
        ("Was ist das EcomFix Accelerator-Programm?",
         "<p>Im Accelerator-Programm begleiten erfahrene PlusFix-Acceleratoren ausgewählte Onlineshops über die Buchhaltung hinaus: mit Kennzahlen, Margenanalyse je Kanal, Liquiditätsplanung und Fördermittel-Check. Interesse meldest du einfach in der kostenlosen Analyse an.</p>", False),
    ]),
]


def faq_item(q, a, open_=False):
    o = " open" if open_ else ""
    return f'<details{o}><summary>{q}<span class="tog" aria-hidden="true">{icon("plus")}</span></summary><div class="ans">{a}</div></details>'


def faq_full():
    out = []
    for gid, title, ic, items in FAQ:
        out.append(f'<div class="faq-group" id="faq-{gid}"><h2><span class="ic-box" style="width:36px;height:36px;border-radius:10px">{icon(ic)}</span>{title}</h2><div class="faq">')
        out += [faq_item(q, a) for q, a, _ in items]
        out.append("</div></div>")
    return "\n".join(out)


def faq_nav():
    return "".join(f'<a href="#faq-{gid}">{title}<span>{len(items)}</span></a>' for gid, title, _, items in FAQ)


def faq_teaser():
    picks = [it for _, _, _, items in FAQ for it in items if it[2]]
    return "\n".join(faq_item(q, re.sub(r'<p class="todo">.*?</p>', '', a), i == 0) for i, (q, a, _) in enumerate(picks))


def strip_tags(s):
    s = re.sub(r'<p class="todo">.*?</p>', '', s)
    return html.unescape(re.sub(r"<[^>]+>", " ", s)).replace("\u00a0", " ").strip().replace("  ", " ")


# ------------------------------------------------------------------ Preis-Bausteine (Preise-Seite)
def receipt_tiers():
    rows = [("bis 500", "inklusive", True), ("bis 1.000", "+24,90&nbsp;€", False), ("bis 1.500", "+49,90&nbsp;€", False),
            ("bis 2.000", "+74,90&nbsp;€", False), ("je weitere 500", "+25&nbsp;€", False)]
    out = []
    for i, (n, p, inc) in enumerate(rows):
        out.append(f'<li class="tier{" tier--inc" if inc else ""}" style="--h:{30 + i * 17}%"><span class="tier__bar" aria-hidden="true"></span><b>{p}</b><span>{n} Belege</span></li>')
    return "".join(out)


def order_tiers():
    rows = [("bis 2.500", "inklusive", "inc"), ("bis 5.000", "+4,90&nbsp;€", ""), ("bis 10.000", "+9,90&nbsp;€", ""),
            ("bis 15.000", "+14,80&nbsp;€", ""), ("bis 20.000", "+19,70&nbsp;€", ""), ("bis 25.000", "+24,60&nbsp;€", ""),
            ("ab 25.001", "individuell", "ind")]
    out = []
    for i, (n, p, k) in enumerate(rows):
        cls = " tier--inc" if k == "inc" else " tier--ind" if k == "ind" else ""
        out.append(f'<li class="tier{cls}" style="--h:{26 + i * 11}%"><span class="tier__bar" aria-hidden="true"></span><b>{p}</b><span>{n}</span></li>')
    return "".join(out)


def ja_table():
    rows = []
    for pid, name, rng, m, y, frm in JA:
        ab = "ab " if frm else ""
        rows.append(f'<tr><th scope="row"><span class="pkg pkg--{pid}">{name}</span></th><td>{rng}</td><td class="num"><strong>{ab}{eur(m)}</strong></td><td class="num">{ab}{de(y)}&nbsp;€</td></tr>')
    return "".join(rows)


def ja_options():
    return "".join(f'<option value="{pid}">{rng} · {name} · {"ab " if frm else ""}{m} €/Monat</option>' for pid, name, rng, m, y, frm in JA)


def state_options():
    return "".join(f'<option value="{c}">{n}</option>' for c, n, r in STATES)


def state_lists():
    alt = ", ".join(n for c, n, r in STATES if r == "alt")
    neu = ", ".join(n for c, n, r in STATES if r == "neu")
    return alt, neu


EXAMPLES = [
    dict(name="Einstieg", logos=["amazon"], ch=1, orders=900, receipts=300, ja=None, hl=False),
    dict(name="Zwei Kanäle", logos=["amazon", "ebay"], ch=2, orders=2400, receipts=700, ja=None, hl=False),
    dict(name="Multichannel", logos=["amazon", "ebay", "shopify"], ch=3, orders=4200, receipts=1200, ja=None, hl=True),
    dict(name="Inkl. Jahresabschluss", logos=["shopify", "ebay"], ch=2, orders=7500, receipts=1000, ja="plus", hl=False),
]


def examples():
    out = []
    jmap = {j[0]: j for j in JA}
    for ex in EXAMPLES:
        lines = [("Grundpreis inkl. 1 Kanal", BASE)]
        if ex["ch"] > 1:
            lines.append((f'{ex["ch"]-1} weiterer Kanal' if ex["ch"] == 2 else f'{ex["ch"]-1} weitere Kanäle', (ex["ch"] - 1) * PER_CHANNEL))
        oc = order_cost(ex["orders"])
        if oc:
            lines.append((f'Bestellungen bis {de(order_limit(ex["orders"]))}', oc))
        rc = receipt_cost(ex["receipts"])
        if rc:
            lines.append((f'Belege bis {de(500 + math.ceil((ex["receipts"]-500)/500)*500)}', rc))
        if ex["ja"]:
            j = jmap[ex["ja"]]
            lines.append((f"Jahresabschluss {j[1]}", j[3]))
        monthly = round(sum(v for _, v in lines), 2)
        year = round(monthly * 12, 2)
        li = "".join(f"<li><span>{t}</span><b>{eur(v)}</b></li>" for t, v in lines)
        logos = "".join(logo(k) for k in ex["logos"])
        out.append(f'''<article class="ex{" ex--hl" if ex["hl"] else ""} reveal">
  <div class="ex__top"><span class="ex__name">{ex["name"]}</span>{'<span class="pill pill--info">Beliebt</span>' if ex["hl"] else ''}</div>
  <div class="ex__logos">{logos}</div>
  <div class="ex__chips"><span>{icon("cart")} {de(ex["orders"])} Bestellungen</span><span>{icon("folder")} {de(ex["receipts"])} Belege</span></div>
  <ul class="ex__lines">{li}</ul>
  <div class="ex__price"><b>{eur(monthly)}</b><span>netto / Monat</span></div>
  <dl class="ex__year"><div><dt>12 Monate</dt><dd>{eur(year)}</dd></div><div><dt>Eigenanteil 50&nbsp;%</dt><dd>{eur(round(year*0.5,2))}</dd></div><div class="hl"><dt>Eigenanteil 80&nbsp;%</dt><dd>{eur(round(year*0.2,2))}</dd></div></dl>
</article>''')
    out.append(f'''<article class="ex ex--ind reveal">
  <div><span class="ex__name">Hohes Volumen</span><div class="ex__chips mt-8"><span>{icon("cart")} mehr als 25.000 Bestellungen / Monat</span></div></div>
  <p class="ex__txt">Ab 25.001 Bestellungen im Monat verhandeln wir deinen Preis individuell – nach der kostenlosen Analyse und inklusive Förder-Check.</p>
  <div class="ex__price"><b>Individuelles Angebot</b></div>
  <a class="btn btn--primary btn--sm" href="#analyse">Analyse anfragen {icon("arrow","arr")}</a>
</article>''')
    return "\n".join(out)


# ------------------------------------------------------------------ Accelerator
PHASES = ["Analyse", "Fundament", "Steuerung", "Skalierung"]
ACCEL_SHOPS = [
    dict(cat="Mode & Accessoires", ic="tag", ch=["amazon", "shopify"], phase=3, focus="Margen je Kanal"),
    dict(cat="Home & Living", ic="building", ch=["amazon", "ebay"], phase=2, focus="Belegprozesse"),
    dict(cat="Elektronik & Zubehör", ic="plug", ch=["amazon", "ebay", "shopify"], phase=4, focus="Neue Marktplätze"),
    dict(cat="Beauty & Pflege", ic="search", ch=["shopify"], phase=1, focus="Datenflüsse"),
    dict(cat="Sport & Outdoor", ic="loop", ch=["ebay", "amazon"], phase=3, focus="Liquidität"),
    dict(cat="Feinkost & Getränke", ic="cart", ch=["shopify", "amazon"], phase=2, focus="Zahlungsabgleich"),
]


def accel_shops():
    out = []
    for i, s in enumerate(ACCEL_SHOPS, 1):
        logos = "".join(logo(k) for k in s["ch"])
        steps = "".join(f'<li class="{"done" if n < s["phase"] else "cur" if n == s["phase"] else ""}"></li>' for n in range(1, 5))
        out.append(f'''<article class="shop reveal" data-channels="{" ".join(s["ch"])}">
  <div class="shop__top"><span class="ic-box">{icon(s["ic"])}</span><span class="pill pill--check">Beispiel</span></div>
  <h3>{s["cat"]}</h3>
  <p class="shop__name"><span class="ph">Shop-Name nach Freigabe</span></p>
  <div class="shop__logos">{logos}</div>
  <div class="shop__phase"><ol class="shop__phases" aria-hidden="true">{steps}</ol><p>Phase {s["phase"]} von 4 · <b>{PHASES[s["phase"]-1]}</b></p></div>
  <dl class="shop__meta"><div><dt>Fokus</dt><dd>{s["focus"]}</dd></div><div><dt>Accelerator</dt><dd><span class="ph">Name folgt</span></dd></div></dl>
</article>''')
    return "\n".join(out)


# ------------------------------------------------------------------ Schnittstellen im Detail
CHANNELS = [
    dict(key="amazon", type="Marktplatz", status="ok", link="#amazon",
         way="Settlement- und Zahlungsberichte aus Seller Central, Schnittstelle nach Prüfung",
         items=["Verkaufserlöse je Bestellung", "Verkaufs-, FBA- und Werbegebühren", "Erstattungen und Rückbuchungen", "Auszahlungen je Abrechnungszeitraum"]),
    dict(key="ebay", type="Marktplatz", status="ok", link="#ebay",
         way="Transaktions- und Auszahlungsberichte der eBay-Zahlungsabwicklung",
         items=["Verkäufe und Versandkosten", "Verkaufsprovisionen und Gebühren", "Erstattungen und Zahlungsfälle", "Auszahlungen auf dein Geschäftskonto"]),
    dict(key="shopify", type="Shopsystem", status="ok", link="#shopify",
         way="Bestell- und Auszahlungsdaten, Shopify Payments sowie angebundene Zahlungsanbieter",
         items=["Bestellungen, Rabatte, Gutscheine", "Versandkosten und Steuersätze", "Shopify-Payments-Gebühren", "Auszahlungen und Rückerstattungen"]),
    dict(key="kaufland", type="Marktplatz", status="check", link=None,
         way="Abrechnungs- und Rechnungsberichte aus dem Kaufland Seller Portal",
         items=["Verkäufe je Bestellung", "Provisionen und Gebühren", "Retouren und Erstattungen", "Auszahlungen"]),
    dict(key="otto", type="Marktplatz", status="check", link=None,
         way="Abrechnungsberichte aus OTTO Market (Partner Connect)",
         items=["Verkäufe und Retouren", "Provisionen und Servicegebühren", "Gutschriften", "Auszahlungen"]),
    dict(key="woocommerce", type="Shopsystem", status="check", link=None,
         way="Bestellexport aus WooCommerce plus Daten der angebundenen Zahlungsanbieter",
         items=["Bestellungen und Rabatte", "Versandkosten", "Zahlungen über Stripe, PayPal, Mollie & Co.", "Erstattungen"]),
    dict(key="etsy", type="Marktplatz", status="check", link=None,
         way="Monatsabrechnungen und Zahlungskonto-Berichte (Etsy Payments)",
         items=["Verkäufe und Versandkosten", "Transaktions-, Listing- und Zahlungsgebühren", "Erstattungen", "Auszahlungen"]),
]
PAYMENTS = [
    dict(key="billbee", type="Warenwirtschaft", text="Automatischer Import und revisionssichere Ablage deiner billbee-Rechnungen und Gutschriften."),
    dict(key="stripe", type="Zahlungsanbieter", text="Abruf der Zahlungen, Gebühren und Auszahlungen deines Stripe-Kontos – inklusive Gebührensplit."),
    dict(key="sumup", type="Zahlungsanbieter", text="Abruf der Kartenzahlungen und Auszahlungen deines SumUp-Kontos – inklusive Gebührensplit."),
    dict(key="adyen", type="Zahlungsanbieter", text="Verarbeitung der Settlement-Berichte: Zahlungen, Interchange- und Schemegebühren, Auszahlungen."),
    dict(key="mollie", type="Zahlungsanbieter", text="Abgleich von Zahlungen, Rückerstattungen, Gebühren und Settlements deines Mollie-Kontos."),
    dict(key="gocardless", type="Lastschrift", text="Lastschrift-Einzüge, Rücklastschriften, Gebühren und Auszahlungen strukturiert übernommen."),
]


def channels_detail():
    out = []
    for c in CHANNELS:
        name = BRAND_NAMES[c["key"]]
        pill = (f'<span class="pill pill--ok">{icon("check")} Unterstützt</span>' if c["status"] == "ok"
                else f'<span class="pill pill--check">{icon("search")} Nach technischer Prüfung</span>')
        items = "".join(f"<li>{icon('check')}{t}</li>" for t in c["items"])
        more = (f'<a class="link-arrow" href="{c["link"]}">{name} im Detail {icon("arrow")}</a>' if c["link"]
                else f'<a class="link-arrow" href="#analyse" data-prefill-channel="{name}">Anbindung prüfen lassen {icon("arrow")}</a>')
        out.append(f'''<article class="chd reveal">
  <div class="chd__top">{logo(c["key"])}<span class="chd__type">{c["type"]}</span></div>
  <dl class="chd__way"><dt>Datenweg</dt><dd>{c["way"]}</dd></dl>
  <ul class="chd__list" aria-label="Was wir bei {name} verarbeiten">{items}</ul>
  <div class="chd__price"><span>Als Hauptkanal <b>inklusive</b></span><span>Als weiterer Kanal <b>+29,90&nbsp;€</b></span></div>
  <div class="ifc__foot">{pill}{more}</div>
</article>''')
    out.append(f'''<article class="chd chd--more reveal">
  <span class="ic-box">{icon("plug")}</span>
  <h3>Dein Kanal ist nicht dabei?</h3>
  <p>Weitere Marktplätze und Shopsysteme prüfen wir technisch in der kostenlosen Analyse – im Rechner erfasst du sie als „sonstige Kanäle“.</p>
  <a class="btn btn--dark btn--sm" href="#analyse">Kanal prüfen lassen {icon("arrow", "arr")}</a>
</article>''')
    return "\n".join(out)


def payments():
    out = []
    for c in PAYMENTS:
        out.append(f'''<div class="ifc">{logo(c["key"])}<span class="chd__type">{c["type"]}</span><p>{c["text"]}</p><div class="ifc__foot"><span class="pill pill--ok">{icon("check")} Schnittstelle / Import</span></div></div>''')
    return "\n".join(out)


ACCEL_BANNER = f'''<aside class="accel-banner reveal" aria-label="Accelerator-Preisvorteil">
  <span class="accel-banner__ic" aria-hidden="true">{icon("rocket")}</span>
  <div class="accel-banner__txt">
    <span class="accel-banner__eyebrow">Accelerator-Vorteil</span>
    <p><b>Shops im Accelerator-Programm profitieren von weiteren Preisvorteilen</b> – zusätzlich zur möglichen Förderung von bis zu 80&nbsp;%.</p>
    <span class="accel-banner__fine">Konditionen besprechen wir individuell in der kostenlosen Analyse.</span>
  </div>
  <a class="btn btn--primary btn--sm" href="#analyse" data-prefill-accel>Für das Programm bewerben {icon("arrow", "arr")}</a>
</aside>'''


# ------------------------------------------------------------------ Bausteine
FORMULA = f'''<div class="formula reveal" aria-label="Preisformel">
        <div class="formula__item formula__item--main"><div class="formula__val">159&nbsp;€</div><div class="formula__lbl">Grundpreis / Monat <br>inkl. 1 Kanal · 2.500 Bestellungen · 500 Belege</div></div>
        <div class="formula__op" aria-hidden="true">+</div>
        <div class="formula__item"><div class="formula__val">29,90&nbsp;€</div><div class="formula__lbl">je weiterem <br>Verkaufskanal</div></div>
        <div class="formula__op" aria-hidden="true">+</div>
        <div class="formula__item"><div class="formula__val">ab 4,90&nbsp;€</div><div class="formula__lbl">Bestellstaffel <br>über 2.500</div></div>
        <div class="formula__op" aria-hidden="true">+</div>
        <div class="formula__item"><div class="formula__val">ab 24,90&nbsp;€</div><div class="formula__lbl">je weitere <br>500 Belege</div></div>
        <div class="formula__op" aria-hidden="true">−</div>
        <div class="formula__item formula__item--fund"><div class="formula__val">bis 80&nbsp;%</div><div class="formula__lbl">Förderung der <br>Gesamtkosten*</div></div>
      </div>'''

CTA = f'''<section class="section section--tight" aria-label="Kostenlose Analyse">
    <div class="wrap">
      <div class="cta-band on-dark">
        <div>
          <h2>Bereit für eine Buchhaltung, die mit deinem Shop mithält?</h2>
          <p>Starte mit der kostenlosen Unternehmensanalyse – inklusive Prüfung deiner Förderfähigkeit. Unverbindlich und persönlich.</p>
          <ul><li>{icon("check")} Kostenlos</li><li>{icon("check")} Unverbindlich</li><li>{icon("check")} Förder-Check inklusive</li></ul>
        </div>
        <div class="btn-row">
          <a class="btn btn--primary" href="#analyse">Kostenlose Analyse {icon("arrow", "arr")}</a>
          <a class="btn btn--ghost" href="#preise">Preis berechnen</a>
        </div>
      </div>
    </div>
  </section>'''

FUND_NOTE = ("Die Förderung ist ein Zuschuss aus öffentlichen Förderprogrammen und setzt die Erfüllung der jeweiligen "
             "Fördervoraussetzungen voraus (u. a. Unternehmensgröße, Förderhöchstbeträge, Antragsfristen). Die Förderfähigkeit "
             "prüfen wir im Einzelfall; ein Anspruch auf Förderung besteht nicht. Abweichende Regelungen für einzelne Regionen sind möglich.")

LANDINGS = {
    "amazon": dict(name="Amazon", h1="Amazon-Buchhaltung: Abrechnungen nachvollziehbar verarbeiten.",
        lead="Settlement-Berichte, Auszahlungen, FBA- und Verkaufsgebühren, Erstattungen: Wir bringen Ordnung in deine Amazon-Daten und übernehmen sie strukturiert in deine Buchhaltung.",
        desc="Amazon-Buchhaltung mit EcomFix: Auszahlungen, Gebühren und Erstattungen nachvollziehbar verarbeiten. Ab 159 € netto monatlich, Förderung möglich.",
        facts=[("card", "Auszahlungen", "Sammelauszahlungen werden in ihre Bestandteile aufgeschlüsselt und zugeordnet."),
               ("tag", "Gebühren", "Verkaufs-, Versand- und Servicegebühren werden als Verkaufskosten sichtbar."),
               ("loop", "Erstattungen", "Rückerstattungen und Rückbuchungen werden sauber berücksichtigt.")],
        items=[("Abrechnungsberichte", "Strukturierte Übernahme der Abrechnungspositionen"),
               ("Zahlungsabgleich", "Auszahlungen mit Abrechnungen abgestimmt"),
               ("Gebührenzuordnung", "Nachvollziehbare Kosten je Abrechnungszeitraum"),
               ("Belege", "Gebührenrechnungen und Gutschriften organisiert")]),
    "ebay": dict(name="eBay", h1="eBay-Buchhaltung: Verkaufsdaten strukturiert verarbeiten.",
        lead="Verkäufe, Zahlungen, Gebühren und Belege aus eBay – sauber zusammengeführt und laufend in deiner Buchhaltung abgebildet.",
        desc="eBay-Buchhaltung mit EcomFix: Verkäufe, Zahlungen und Gebühren strukturiert verarbeiten. Ab 159 € netto monatlich, Förderung möglich.",
        facts=[("cart", "Verkäufe", "Bestellungen werden vollständig und nachvollziehbar übernommen."),
               ("card", "Zahlungen", "Auszahlungen werden den zugrunde liegenden Verkäufen zugeordnet."),
               ("receipt", "Abrechnungen", "Gebühren und Abzüge werden transparent erfasst.")],
        items=[("Transaktionsberichte", "Verkäufe und Gebühren strukturiert verarbeitet"),
               ("Auszahlungsabgleich", "Zahlungseingänge zugeordnet"),
               ("Rücksendungen", "Erstattungen nachvollziehbar berücksichtigt"),
               ("Belege", "Rechnungen und Gebührenbelege geordnet")]),
    "shopify": dict(name="Shopify", h1="Shopify-Buchhaltung: Shop- und Zahlungsdaten abstimmen.",
        lead="Shopify-Bestellungen, Zahlungsanbieter und Buchhaltung greifen ineinander. Wir stimmen deine Shop- und Zahlungsdaten ab und halten deine Buchhaltung aktuell.",
        desc="Shopify-Buchhaltung mit EcomFix: Shop- und Zahlungsdaten abstimmen und laufend verarbeiten. Ab 159 € netto monatlich, Förderung möglich.",
        facts=[("store", "Shop", "Bestellungen, Rabatte und Versandkosten werden strukturiert übernommen."),
               ("card", "Payment", "Zahlungen über verschiedene Anbieter werden abgeglichen."),
               ("file", "Buchhaltung", "Abgestimmte Daten fließen in dein Buchhaltungssystem.")],
        items=[("Bestelldaten", "Strukturiert aus deinem Shop übernommen"),
               ("Zahlungsanbieter", "Auszahlungen und Gebühren abgeglichen"),
               ("Kontenabstimmung", "Differenzen frühzeitig erkannt"),
               ("Belege", "Rechnungen und Gutschriften organisiert")]),
}


def landing(key):
    d = LANDINGS[key]
    facts = "".join(f'<div class="card reveal"><span class="ic-box">{icon(ic)}</span><h3>{t}</h3><p>{x}</p></div>' for ic, t, x in d["facts"])
    items = "".join(f'<li>{icon("check")}<div><b>{t}</b><span>{x}</span></div></li>' for t, x in d["items"])
    name = d["name"]
    return f'''<!-- ======================================================= {name.upper()} -->
<section class="page" id="{key}" data-title="{name}-Buchhaltung für Onlinehändler | EcomFix by PlusFix" data-desc="{d['desc']}" tabindex="-1" aria-labelledby="h-{key}">
  <div class="subhero">
    <div class="wrap split">
      <div>
        <ol class="crumbs" aria-label="Brotkrumen"><li><a href="#start">Start</a></li><li><a href="#schnittstellen">Schnittstellen</a></li><li aria-current="page">{name}</li></ol>
        <span class="eyebrow">{name}-Buchhaltung</span>
        <h1 id="h-{key}">{d['h1']}</h1>
        <p class="lead">{d['lead']}</p>
        <div class="btn-row"><a class="btn btn--primary" href="#analyse" data-prefill-channel="{name}">Kostenlose Analyse {icon("arrow","arr")}</a><a class="btn btn--ghost" href="#preise">Preis berechnen</a></div>
      </div>
      <div class="stat-card">
        <div class="plat__top">{logo(key, "lg--lp")}<span class="pill pill--ok">{icon("check")} Unterstützter Kanal</span></div>
        <dl class="mt-16">
          <div><dt>{name} als Hauptkanal</dt><dd>im Grundpreis enthalten</dd></div>
          <div><dt>{name} als weiterer Kanal</dt><dd>+29,90&nbsp;€ / Monat</dd></div>
          <div><dt>Inklusive</dt><dd>2.500 Bestellungen &amp; 500 Belege</dd></div>
          <div><dt>Förderung</dt><dd>50&nbsp;% bzw. 80&nbsp;% möglich*</dd></div>
        </dl>
        <p class="fine mt-16">* je nach Bundesland, vorbehaltlich der Fördervoraussetzungen.</p>
      </div>
    </div>
  </div>
  <section class="section" aria-labelledby="h-{key}-what">
    <div class="wrap">
      <div class="section-head"><span class="eyebrow">Was wir verarbeiten</span><h2 id="h-{key}-what">Vom {name}-Bericht zur abgestimmten Buchhaltung.</h2></div>
      <div class="lp-facts">{facts}</div>
      <div class="split split--top mt-48">
        <ul class="checklist">{items}</ul>
        <div class="card" style="padding:30px">
          <span class="ic-box ic-box--dark">{icon("info")}</span>
          <h3>Gut zu wissen</h3>
          <p>Eine direkte Live-Anbindung sagen wir erst zu, wenn sie für dein Unternehmen getestet ist. Regelmäßige Dateiimporte sind eine verlässliche Alternative.</p>
          <p class="fine mt-16">{name} und das {name}-Logo sind Marken des jeweiligen Inhabers. Die Nennung dient ausschließlich der Beschreibung der Kompatibilität; eine Partnerschaft oder Empfehlung ist damit nicht verbunden.</p>
        </div>
      </div>
    </div>
  </section>
  {CTA}
</section>'''


def expand(text):
    alt, neu = state_lists()
    text = re.sub(r"\{\{i:([a-z]+)(?::([a-z-]+))?\}\}", lambda m: icon(m.group(1), m.group(2) or ""), text)
    text = re.sub(r"\{\{logo:([a-z]+)(?::([a-z-]+))?\}\}", lambda m: logo(m.group(1), m.group(2) or ""), text)
    text = re.sub(r"\{\{svglogo:([a-z]+):(\d+):(\d+):(\d+)\}\}", lambda m: svg_logo(m.group(1), m.group(2), m.group(3), int(m.group(4))), text)
    text = text.replace("{{brand}}", brand()).replace("{{brand:dark}}", brand(True))
    text = text.replace("{{services:compact}}", services("compact")).replace("{{services:full}}", services("full"))
    text = text.replace("{{faq_full}}", faq_full()).replace("{{faq_nav}}", faq_nav()).replace("{{faq_teaser}}", faq_teaser())
    text = text.replace("{{formula}}", FORMULA).replace("{{cta}}", CTA).replace("{{fund_note}}", FUND_NOTE)
    text = text.replace("{{states_alt}}", alt).replace("{{states_neu}}", neu)
    text = text.replace("{{state_options}}", state_options()).replace("{{ja_options}}", ja_options()).replace("{{ja_table}}", ja_table())
    text = text.replace("{{order_tiers}}", order_tiers()).replace("{{channels_detail}}", channels_detail())
    text = text.replace("{{payments}}", payments()).replace("{{accel_banner}}", ACCEL_BANNER)
    text = text.replace("{{receipt_tiers}}", receipt_tiers()).replace("{{examples}}", examples()).replace("{{accel_shops}}", accel_shops())
    for k, v in COMPANY.items():
        text = text.replace("{{co:" + k + "}}", v)
    text = re.sub(r"\{\{landing:([a-z]+)\}\}", lambda m: landing(m.group(1)), text)
    assert "{{" not in text, re.findall(r"\{\{[^}]+\}\}", text)[:5]
    return text


# ------------------------------------------------------------------ SEO: strukturierte Daten
def jsonld():
    org = {
        "@type": ["Organization", "AccountingService"], "@id": "#plusfix",
        "name": COMPANY["name"], "brand": {"@type": "Brand", "name": "EcomFix"},
        "description": "EcomFix by PlusFix: laufende E-Commerce-Buchhaltung für Onlinehändler auf Amazon, eBay und Shopify.",
        "email": COMPANY["email"], "telephone": COMPANY["phone"], "vatID": COMPANY["vat"],
        "legalName": COMPANY["name"], "founder": {"@type": "Person", "name": COMPANY["ceo"]},
        "address": {"@type": "PostalAddress", "streetAddress": COMPANY["street"], "postalCode": COMPANY["zip"],
                    "addressLocality": COMPANY["city"], "addressCountry": "DE"},
        "areaServed": {"@type": "Country", "name": "Deutschland"}, "priceRange": "ab 159 € netto / Monat",
        "sameAs": ["https://www.linkedin.com/company/plusfix", "https://www.xing.com/pages/plusfix",
                   "https://www.facebook.com/plusfix", "https://www.instagram.com/plusfix.de/"],
    }
    service = {
        "@type": "Service", "name": "EcomFix – E-Commerce-Buchhaltung", "serviceType": "Buchhaltung für Onlinehändler",
        "provider": {"@id": "#plusfix"}, "areaServed": "DE", "audience": {"@type": "BusinessAudience"},
        "offers": {"@type": "Offer", "priceCurrency": "EUR", "price": "159.00", "eligibleCustomerType": "https://schema.org/Business",
                   "priceSpecification": {"@type": "UnitPriceSpecification", "price": "159.00", "priceCurrency": "EUR",
                                          "unitText": "Monat", "valueAddedTaxIncluded": False,
                                          "billingDuration": {"@type": "QuantitativeValue", "value": 12, "unitCode": "MON"}}},
    }
    faq = {"@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": strip_tags(a)}}
        for _, _, _, items in FAQ for q, a, _ in items]}
    site = {"@type": "WebSite", "name": "EcomFix by PlusFix", "inLanguage": "de-DE", "publisher": {"@id": "#plusfix"}}
    if SITE_URL:
        org["url"] = SITE_URL + "/"
        site["url"] = SITE_URL + "/"
    data = {"@context": "https://schema.org", "@graph": [org, service, site, faq]}
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


css = (SRC / "style.css").read_text() + "\n/* Brand logos (eingebettet) */\n" + logo_css()
js = (SRC / "app.js").read_text()
body = "\n".join(expand((SRC / f).read_text()) for f in ["icons.html", "body_home.html", "body_pages.html", "body_legal.html", "calc_template.html"])

TITLE = "EcomFix – Buchhaltung für Onlinehändler ab 159 € | Amazon, eBay, Shopify"
DESC = ("E-Commerce-Buchhaltung für Amazon, eBay & Shopify: ab 159 € netto/Monat inkl. 2.500 Bestellungen und 500 Belegen. "
        "Bis zu 80 % Förderung möglich. Kostenlose Analyse.")

if SITE_URL:
    ROBOTS = ('<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">\n'
              f'<link rel="canonical" href="{SITE_URL}/">\n<meta property="og:url" content="{SITE_URL}/">')
else:
    ROBOTS = '<meta name="robots" content="noindex, nofollow"><!-- Staging: vor Livegang SITE_URL setzen -> index, follow + Canonical -->'

doc = f'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{TITLE}</title>
<meta name="description" content="{DESC}">
{ROBOTS}
<meta name="author" content="{COMPANY['name']}">
<meta name="theme-color" content="#333333">
<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
<meta property="og:site_name" content="EcomFix by PlusFix">
<meta property="og:title" content="{TITLE}">
<meta property="og:description" content="{DESC}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="{TITLE}">
<meta name="twitter:description" content="{DESC}">
<script type="application/ld+json">{jsonld()}</script>
<style>
{css}
</style>
</head>
<body>
{body}
<script>
{js}
</script>
</body>
</html>
'''
OUT.write_text(doc)
print(f"wrote {OUT} ({len(doc)/1024:.0f} KB)")
