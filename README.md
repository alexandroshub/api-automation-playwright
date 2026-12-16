# API Automation with Playwright

API test automation project built with Playwright and TypeScript, running in CI with GitHub Actions.

## Technologies

- Playwright Test (`@playwright/test`)
- TypeScript
- Node.js type definitions (`@types/node`)
- GitHub Actions (workflows in `.github/workflows/`)

## Structure

- `tests/` — test specs, including `api.spec.ts` and `example.spec.ts`
- `playwright.config.ts` — Playwright configuration
- `package.json` / `package-lock.json` — project metadata and dependencies
- `.github/workflows/` — CI workflows (Playwright and Node.js)

## How to run

Install dependencies, then run the test suite:

```bash
npm install
npx playwright install
npm test
```

The `test` script in `package.json` runs `npx playwright test`.
