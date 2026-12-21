# Shatha Faisal Alhujaili — Portfolio

Portfolio of a Management Information Systems graduate: **"Evidence, not guesses."**
Featured work: **DATA DETECTIVE**, a live bilingual data-analysis game, and **Airport Operations Analytics**, four case studies from practical training at Madinah Airport. Every skill on the site is tagged with the evidence behind it.

**Live site:** https://shathaafaisal4-coder.github.io/shatha-data-analyst-portfolio/

## Structure

| Path | What it is |
|---|---|
| `index.html` | Single-page portfolio (v3) |
| `css/style.css` | Design system and responsive layout (desktop, tablet, mobile; reduced motion; print) |
| `js/main.js` | Progressive enhancement: menu, active section, DATA DETECTIVE screens and live play, case board, airport tabs (deep links `#case-payload`, `#case-crew`, `#case-recon`, `#case-hajj`), cleaning-rule demo, skills filter, lightbox, reveal-on-scroll. The page is fully readable without JS. |
| `assets/img/` | Anonymized screenshots. `*-640.webp` and `*-1200.webp` are served responsively (srcset); full-size JPGs open in the lightbox |
| `assets/fonts/` | Inter and Special Elite (SIL OFL 1.1, licences included), served locally |
| `assets/og-image.jpg`, `assets/apple-touch-icon.png` | Social-sharing preview (1200×630) and home-screen icon |
| `robots.txt`, `sitemap.xml` | Search-engine indexing configuration |
| `assets/Shatha_Alhujaili_Data_Analyst_Portfolio.pdf` | Downloadable PDF summary, 11 A4 pages, v3 content (built by `Portfolio_Output/build/pdf_v3/build_pdf.py`) |

No framework, no build step, no external requests except the optional "Play it here" frame, which loads the live game.

## Preview locally

```bash
cd website
python -m http.server 8000
# open http://localhost:8000
```

## Confidentiality

Screenshots were rendered from the original work files, with airlines, hotels, flight and tail numbers, stations and free-text remarks replaced by neutral labels. No original datasets, workbooks or internal reports are stored in this repository.

## Publishing (GitHub Pages)

Settings → Pages → Source: **Deploy from a branch** → Branch: **main** / **(root)**.

© 2026 Shatha Faisal Alhujaili
