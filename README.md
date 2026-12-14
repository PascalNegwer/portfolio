# Portfolio

Persönliche Vita-/Portfolio-Seite auf GitHub Pages – gebaut mit Vue 3, TypeScript, Vite und Tailwind CSS. Live unter: https://pascalnegwer.github.io/portfolio/

## Entwicklung

```bash
npm install
npm run dev
```

## Checks & Tests

```bash
npm run lint       # ESLint (JS/TS/Vue)
npm run typecheck  # vue-tsc --noEmit
npm run test       # Vitest (Unit-/Komponententests)
npm run audit      # npm audit, schlägt bei high/critical fehl
npm run build
```

In CI laufen zusätzlich Dependency-Reviews für PRs (OSV-Scan neuer Dependencies) und
`npm ci` mit `ignore-scripts` (siehe `.npmrc`), damit keine Postinstall-Skripte
ungeprüft ausgeführt werden.

Lokale Vorschau des Produktions-Builds:

```bash
npm run build
npm run preview
```

## Inhalte bearbeiten

Alle Inhalte (Name, Über-mich-Texte, Skills, Projekte, Links) liegen zentral in
[`src/data/profile.ts`](src/data/profile.ts) und können dort angepasst werden.

## Deployment

Beim Push auf `main` wird die Seite automatisch per GitHub Actions gebaut und auf
GitHub Pages veröffentlicht (siehe `.github/workflows/deploy.yml`).

Aktivierung in den Repository-Einstellungen unter **Settings → Pages → Source: GitHub Actions**.

Das URL-Präfix wird in `vite.config.ts` über `base` gesteuert (Standard: `/portfolio/`).
Falls das Repository einen anderen Namen hat, `GITHUB_PAGES_BASE` im Workflow setzen
oder den Fallback in `vite.config.ts` anpassen.
