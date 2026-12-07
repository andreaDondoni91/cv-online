# Andrea Dondoni — Portfolio - https://www.andreadondoni.com/

[![CI](https://github.com/andreaDondoni91/cv-online/actions/workflows/ci.yml/badge.svg)](https://github.com/andreaDondoni91/cv-online/actions/workflows/ci.yml)
[![E2E (live site)](https://github.com/andreaDondoni91/cv-online/actions/workflows/e2e.yml/badge.svg)](https://github.com/andreaDondoni91/cv-online/actions/workflows/e2e.yml)

Portfolio personale costruito con **Gatsby + React + Tailwind CSS**, in italiano e inglese.

Il concept: la carriera raccontata come il **changelog di un repository** —
ogni ruolo è una "release" (da `v1.0.0` allo stage in DHL fino a `v6.0.0`,
il ruolo attuale), con voci in stile `Added / Changed / Fixed`, competenze
presentate come `package.json`, e un hero in stile terminale.

## Struttura del progetto

```
locales/{it,en}/translation.json → tutti i testi del sito (changelog, competenze, privacy, SEO)
src/components/                  → un componente per sezione (Hero, Changelog, Skills, ...)
src/pages/                       → home (index.js) e privacy policy (privacy.js)
src/styles/                      → Tailwind, regole custom (grid, timeline) e font
static/                          → CV in PDF, favicon, immagine Open Graph
scripts/cv/                      → generatore dei CV in PDF
```

Per aggiornare i contenuti **non serve toccare i componenti**: basta modificare
`locales/it/translation.json` e `locales/en/translation.json` (stessa struttura in entrambe le lingue).

- Nuova esperienza lavorativa → aggiungi una voce in `changelog.releases`
- Competenze → `skills.dependencies` / `skills.devDependencies`
- CV scaricabile → modifica `CONTENT` in `scripts/cv/generate_cv.py` e rigenera i PDF in `static/`
  (il percorso è in `cv.file`); controlla che restino di 2 pagine:

```bash
python3 -m venv .venv && .venv/bin/pip install -r scripts/cv/requirements.txt
.venv/bin/python scripts/cv/generate_cv.py
```

## Sviluppo in locale

Con Docker:

```bash
docker compose up --build
```

Oppure con [Node.js](https://nodejs.org/) 22 e npm:

```bash
npm install
npm run develop
```

Il sito sarà disponibile su `http://localhost:8000`.

## Analytics

Google Tag Manager viene caricato solo dopo il consenso dell'utente. L'ID va in
`.env.development` / variabili d'ambiente Netlify come `GATSBY_GTM_ID`; senza ID
il banner cookie non viene mostrato.

## Qualità

- **Lint e unit test** (ESLint + Jest/Testing Library): `npm run lint`, `npm test`.
  Girano a ogni push nel workflow [CI](.github/workflows/ci.yml) e prima di ogni build (`npm run build`).
- **Test end-to-end sul sito live** (Playwright, desktop e mobile) in [`e2e/`](e2e/):
  contenuti in entrambe le lingue, cambio lingua, download del CV, consenso cookie
  (nessuna richiesta di analytics prima del consenso), SEO e header di sicurezza.
  Girano ogni giorno e dopo ogni deploy di produzione nel workflow [E2E](.github/workflows/e2e.yml).

```bash
npx playwright install chromium
npm run test:e2e                                  # contro https://andreadondoni.com
BASE_URL=http://localhost:9000 npm run test:e2e   # contro una build locale (npm run build && npm run serve)
```

I test bloccano sempre le richieste a Google Tag Manager/Analytics, quindi non sporcano le statistiche del sito.
