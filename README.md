# Midnight Ghost · Portfolio

Bilingual (English / French) portfolio for **Midnight Ghost**, an AI Workflow Designer and creator of the night-ride channels *Midnight Ghost* and *Fantôme de Minuit*.

Live: <https://midnight-ghost.vercel.app/> · Français : <https://midnight-ghost.vercel.app/fr/> · GitHub profile: <https://github.com/midnightghostrides>

## What's inside

- Certificate-style four-tier skills pathway (self-assessed, not an official certification)
- Timeline of the millennial path from C and C++ to AI agents
- Table of 16 AI job titles beyond prompt writing
- Brand case study
- Experience: CompTIA A+ foundation and 15+ years of hands-on IT, described by the work done
- Services: thirteen practice areas, each with the evidence behind it (data in `svc_data.py`)
- FAQ and a contact form (Web3Forms)

## Built for search engines and AI assistants

- Prerendered static HTML: every word is readable without JavaScript
- `hreflang` alternates and a sitemap with language links
- JSON-LD: WebSite, ProfilePage, Person (with `hasCredential` and `sameAs`), DefinedTermSet, FAQPage
- `robots.txt` that welcomes AI crawlers, plus `llms.txt`, `llms-full.txt` and `fr/llms-full.txt`
- Open Graph share cards per language (`og.png`, `og-fr.png`)

## Files

| File | Role |
|---|---|
| `src.html` | English source page (edit this) |
| `make-fr.py` | Builds the French page from `src.html`; stops if an English string changed |
| `build.sh` | Renders both pages in headless Chrome, plus share cards and icons |
| `index.html`, `fr/index.html` | Generated pages that get deployed |
| `og.html`, `icons.html` | Sources for the share card and icons |
| `vercel.json` | Clean URLs and headers |

## Build and deploy

```bash
bash build.sh                       # needs Google Chrome and Python 3
npx vercel@latest deploy --prod --yes
```

© Midnight Ghost
