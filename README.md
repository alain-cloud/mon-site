# Alaeddine Najjar — Cloud Architecture Portfolio

A multilingual professional portfolio in English, French, Spanish, and Arabic. It presents technology leadership, cloud and enterprise architecture, selected technical work, career history, credentials, and contact options. The site is a static React application built with Vite and deployed to GitHub Pages.

## Requirements

- Node.js 22.19 or newer (the required version is recorded in `.nvmrc`)
- npm

## Local development

```sh
npm ci
npm run dev
```

Vite prints the local preview URL. The application reads its localized Markdown content directly from `content/`.

## Validation and production build

```sh
npm test
npm run lint
npm run build
npm run preview
```

The production output is generated in `dist/`; it is not committed. `npm run preview` serves that output locally after a build.

## Repository structure

- `content/{en,fr,es,ar}/` — localized profile, impact, expertise, community, experience, projects, credentials, and contact content.
- `src/App.jsx` — page composition, language selection, CV links, and interactions.
- `src/contentUtils.js` — Markdown/front-matter parsing for the portfolio.
- `public/logos/` — locally stored employer and credential marks.
- `public/cv/` — downloadable CV files.
- `test/` — Node.js unit tests.
- `.github/workflows/static.yml` — active GitHub Pages build and deployment workflow.

## Updating content

Edit the matching Markdown file in each `content/<language>/` directory and preserve its front matter and section structure. `content/README.md` documents the current authoring conventions, anonymization rules, and local assistant behavior. Review all four language versions before publishing a factual or career-history change.

The featured architecture articles and their sample repositories are linked from the blog at `https://blog.alaeddinenajjar.com`. They are labeled as reference architectures or technical demonstrations, not as client engagements.

## Localized pages and CVs

Run `npm run check` to validate the production pages. The build renders localized HTML and generates the sitemap for the four language paths. The root defaults to English and remembers explicit language selections when storage is available. Replace the corresponding file in `public/cv/` whenever a CV changes. Markdown edits do not regenerate PDFs.

The recruiter assistant uses fixed topic rules and inverse document frequency to rank excerpts from the selected language. It runs entirely in the browser.

## GitHub Pages and custom domain

The active workflow builds with Node.js 22 and deploys `dist/` to GitHub Pages when changes are pushed to `main`. The site expects to be served at the root of alaeddinenajjar.com. Deployment workflow and domain settings should be changed only when the hosting model changes.

## Security and third-party services

YouTube embeds use the privacy-enhanced host and load lazily.

## Licensing

No repository-wide license file is currently declared. Local brand marks remain subject to their owners' trademark and brand-use requirements; see `public/logos/README.md`.

## CV previews and local interaction

After replacing a CV, regenerate its previews with Poppler, for example
`pdftoppm -scale-to 1600 -png public/cv/Alaeddine-Najjar-CV-FR.pdf public/previews/fr`.
Check page counts in the preview component and page tests if pagination changes.
The viewer loads only the current page. The assistant retains up to five questions in component memory. Job comparison matches a fixed vocabulary against the profile and does not evaluate candidate suitability. Only theme and language preferences use browser storage.

## Recruiter pages and automation

The localized profiles link to `/fr/recruteurs/`, `/en/recruiters/`, `/es/reclutadores/` and `/ar/recruiters/`. Run `npm run check` to build and check all eight pages and local links. The QR codes point to the public localized portfolios. The vCards use the existing public email address. Map markers represent the three countries, with Montréal used for Canada. Geography uses Natural Earth via world-atlas.

- `npm run blog` updates the three latest English posts from the Atom feed. A failed fetch keeps the checked-in snapshot. The Pages workflow refreshes it daily and on deployment.
- `npx playwright install chromium firefox webkit` installs the browser binaries for `npm run e2e`.
- After changing the headline or illustration, run `npm run build && npm run share && npm run check` to refresh and package the four 1200×630 sharing images.
- `npm run audit:pages` writes local Lighthouse reports for the French profile and recruiter page to reports/. The scheduled external link check flags responses needing review, including sites that reject HEAD requests.
- The skills comparison matches an explicit vocabulary. The export only contains matching terms, source labels and terms to confirm. The offer itself stays in the current page.
