# KleurParadijs

Een kleurapp voor kleine kinderen (vanaf ±3 jaar), gemaakt voor de tablet.
Geen advertenties, geen aankopen, geen tracking en hij werkt offline.

## Functies
- 24 eigen kleurplaten: eenhoorns, prinsessen, puppy's en poesjes, plus een leeg blad
- Tik om te kleuren (nooit buiten de lijntjes), kwast, gum, ongedaan maken
- 12 kleuren en een regenboogkleur
- Automatisch bewaren op het apparaat
- Confetti en een muziekje als de kleurplaat (bijna) af is
- Ouderslot (tandwieltje 3 seconden vasthouden):
  - eigen kleurplaten toevoegen uit een foto, afbeelding of PDF
  - eigen kleurplaten verwijderen, tekeningen wissen

## Lokaal draaien
```powershell
python -m http.server 8080 --directory D:\Scripts\KleurParadijs
```
Open daarna http://localhost:8080. Offline werken en installeren gaat alleen via
https (GitHub Pages) of localhost.

## Online zetten (GitHub Pages)
1. Push deze map naar een GitHub-repository.
2. Ga naar Settings → Pages → "Deploy from a branch", kies `main` en map `/ (root)`.
3. Open de link op de tablet in Chrome → menu ⋮ → "App installeren" / "Toevoegen aan startscherm".

Na een wijziging: verhoog `CACHE` in `sw.js` (bijv. `kleurparadijs-v2`) zodat oude
bestanden netjes worden opgeruimd. De tablet krijgt de nieuwe versie bij de tweede keer openen.

## Opbouw
- `js/pages/` — kleurplaten als SVG (helpers, figuren, taferelen)
- `js/fill.js` — vlakken herkennen en vullen
- `js/importer.js` — foto/afbeelding omzetten naar lijnwerk
- `js/pdf.js` + `vendor/pdfjs/` — PDF's lezen ([pdf.js](https://mozilla.github.io/pdf.js/), Apache-2.0)
- `sw.js` — offline opslag
