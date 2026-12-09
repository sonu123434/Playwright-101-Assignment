# Playwright 101 TestMu AI Assignment

Reusable Playwright implementation for the three TestMu AI Selenium Playground scenarios.

## Project structure

- `pages/` contains Page Object Model classes and shared navigation behavior.
- `fixtures/test-fixtures.js` exposes page objects as Playwright fixtures.
- `test-data/form-data.js` contains reusable form values.
- `tests/scenario-1-simple-form.spec.js` tests the simple form scenario.
- `tests/scenario-2-slider.spec.js` tests the slider scenario.
- `tests/scenario-3-input-form.spec.js` tests input form validation and success.

## Setup

```powershell
npm install
npx playwright install chromium firefox
```

Copy `.env.example` to `.env` and set `TESTMU_USERNAME`, `TESTMU_ACCESS_KEY`, and optionally `TESTMU_BUILD`. Never commit `.env`.

## Run locally

```powershell
npm test
npm run test:scenario1
npm run test:scenario2
npm run test:scenario3
```

## Run on TestMu AI

```powershell
npm run test:testmu
```

This runs in parallel on Windows 10 Chromium and macOS Catalina Firefox, with screenshots, video, traces, network logs, and console logs enabled.

## Report

```powershell
npm run report
```

Capture the TestMu session IDs from the Automation Dashboard for exam submission.
