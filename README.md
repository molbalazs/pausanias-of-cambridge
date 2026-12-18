# Pausanias of Cambridge

An explorable, question-answering map of the people, places and events of Cambridge, built from
Wikipedia, Wikidata and other open sources.

Named after **Pausanias**, the 2nd-century Greek traveller whose *Description of Greece* went place
by place, recording the monuments, people and legends tied to each spot.

**Live site:** https://molbalazs.github.io/pausanias-of-cambridge/

## Status

Phase 0: foundations. A hello-world page and API, with CI and deployment.

## Layout

```
backend/    Python API (FastAPI, managed with uv)
frontend/   Web app (Vite + TypeScript, tested with Playwright)
.github/    CI (lint + tests) and GitHub Pages deployment
```

## Running locally

Backend (needs [uv](https://docs.astral.sh/uv/)):

```bash
cd backend
uv sync
uv run uvicorn pausanias.main:app --reload   # http://localhost:8000
uv run pytest
uv run ruff check . && uv run ruff format --check .
```

Frontend (needs Node 24+):

```bash
cd frontend
npm install
npm run dev                          # http://localhost:5173
npx playwright install chromium      # first time only
npm run test:e2e
```

## CI/CD

- **CI** (`.github/workflows/ci.yml`) runs on every push and pull request: backend lint and tests,
  frontend type-check, build and Playwright end-to-end test.
- **Deploy** (`.github/workflows/deploy.yml`) publishes the frontend to GitHub Pages on every push
  to `main`.
