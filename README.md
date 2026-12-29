# EcomFix by PlusFix – Website

Buchhaltung für E-Commerce: Abrechnungen, Zahlungen und Belege automatisch abgestimmt.
Betreiber: PlusFix GmbH, Rosenthaler Straße 72A, 10119 Berlin · Stand: Januar 2027

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html` | Fertige Website (eine Datei, keine externen Abhängigkeiten) – das ist, was veröffentlicht wird |
| `src/` | Quellen: Seiten-Markup (`body_*.html`), Preisrechner (`calc_template.html`), Stylesheet, JavaScript, Icons |
| `build.py` | Setzt `src/` zu `index.html` zusammen. Hier stehen auch Firmendaten, Preise, FAQ und die Live-Domain (`SITE_URL`) |
| `logos/` | Logo-Dateien als `<name>.png` (z. B. `datev.png`). Fehlt eine Datei, erscheint der Markenname als Schriftzug |
| `tests/test_calc.js` | 44 Tests für den Preisrechner |
| `docs/EcomFix-Designsystem.md` | Designsystem und Leitfaden für weitere Seiten |

## Ändern und neu bauen

```bash
python3 build.py          # erzeugt index.html (Python 3.8+, keine Pakete nötig)
node tests/test_calc.js   # Preisrechner prüfen (Node 18+)
```

Danach `index.html` mit committen. Die GitHub Action unter `.github/workflows/build.yml` prüft bei jedem Push, ob die Tests bestehen und `index.html` aktuell ist.

## Veröffentlichen

- **STRATO:** `index.html` (und ggf. `robots.txt`) per SFTP in das Webverzeichnis laden.
- **GitHub Pages (Vorschau):** Settings → Pages → Branch `main`, Ordner `/ (root)`.

## Vor dem Livegang

1. In `build.py` `SITE_URL = "https://www.DOMAIN.de"` setzen und neu bauen – dann wird aus `noindex` → `index, follow`, Canonical und `og:url` werden gesetzt.
2. In `robots.txt` die Sitemap-Zeile aktivieren und eine `sitemap.xml` anlegen.
3. AV-Vertrag mit STRATO und DPA bei Web3Forms abschließen, Speicherdauer bei Web3Forms auf ca. 30 Tage setzen.
4. Rechtstexte (Impressum, Datenschutz, AGB) juristisch prüfen lassen.

## Hinweise

- Formulare senden über Web3Forms. Der Access Key steht in `src/app.js` (`CONFIG.formAccessKey`). Er ist für den Einsatz im Browser gedacht und daher im Seitenquelltext sichtbar; in Web3Forms kann er auf die eigene Domain beschränkt werden.
- Markennamen und Logos Dritter sind Eigentum der jeweiligen Inhaber.

© 2027 PlusFix GmbH. Alle Rechte vorbehalten.
