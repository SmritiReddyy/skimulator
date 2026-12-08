# Skimulator

[![CI](https://github.com/SmritiReddyy/skimulator/actions/workflows/ci.yml/badge.svg)](https://github.com/SmritiReddyy/skimulator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![Python](https://img.shields.io/badge/python-3.11%2B-3776AB?logo=python&logoColor=white)
![React](https://img.shields.io/badge/react-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/typescript-5-3178C6?logo=typescript&logoColor=white)

**Simulates how an applicant tracking system skims your resume, and shows you what survives.**

Most companies run resumes through an ATS (Workday, Greenhouse, Lever, iCIMS) before a person reads them. These parsers are much dumber than people expect: two-column layouts get read straight across, tables get skipped, and text inside headers or images disappears. Skimulator parses your PDF or Word file the same naive way, shows you exactly what comes out, and tells you what to fix.

![Skimulator results: ATS score, keyword match and issues](docs/screenshots/results.png)

## Features

- **PDF and Word.** Upload a `.pdf` or `.docx` resume.
- **Raw extraction view.** The plain text an ATS actually gets from your file, next to a preview of the original, with lines that mix two columns highlighted.
- **Layout checks.** Multi-column pages, tables, images and scanned or outlined text.
- **Section detection.** Flags missing or non-standard headings for Experience, Education and Skills.
- **Contact check.** Confirms your email and phone are readable in the body text.
- **Job description match.** Paste a posting to see which keywords you hit and which you missed.
- **Private by design.** Files are processed in memory and never stored.

A two-column resume, as the parser reads it. Each highlighted line mixes text from both columns:

![Side-by-side view of a two-column resume and its scrambled extraction](docs/screenshots/side-by-side.png)

## Tech stack

| Layer    | Stack                                          |
| -------- | ---------------------------------------------- |
| Backend  | Python 3.11+, FastAPI, pdfplumber, python-docx, Pydantic |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS v4    |
| Testing  | pytest (generated PDF and DOCX fixtures), Vitest + React Testing Library |

## Quick start with Docker

```bash
docker compose up --build
```

Then open http://localhost:8080. nginx serves the frontend and forwards `/api` to the backend container, so nothing else needs installing. Stop it with `docker compose down`.

| Service    | Image                      | Port                            |
| ---------- | -------------------------- | ------------------------------- |
| `frontend` | nginx serving the Vite build | 8080 (host) → 80              |
| `backend`  | Python 3.12 + uvicorn      | 8000 (internal only)            |

## Running locally without Docker

```bash
# Backend (http://localhost:8000)
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -e '.[dev]'
uvicorn app.main:app --reload

# Frontend (http://localhost:5173), in a second terminal
cd frontend
npm install
npm run dev
```

## Development

| Task              | Backend (`backend/`)             | Frontend (`frontend/`)  |
| ----------------- | -------------------------------- | ----------------------- |
| Lint              | `ruff check .`                   | `npm run lint`          |
| Format            | `ruff format .`                  | `npm run format`        |
| Test              | `pytest`                         | `npm test`              |
| Typecheck + build |                                  | `npm run build`         |

CI runs all of these on every push and pull request, then builds both Docker images and smoke-tests the running stack.

## Deploying

The repo ships configs for a free-tier setup: the API on [Render](https://render.com) and the frontend on [Vercel](https://vercel.com).

1. **API.** In Render, choose *New → Blueprint* and point it at this repo. `render.yaml` builds `backend/Dockerfile`. Once it's live, note its URL.
2. **Frontend.** In Vercel, import the repo with `frontend` as the root directory. Set `VITE_API_URL` to the API URL from step 1.
3. **CORS.** Back in Render, set `SKIM_CORS_ORIGINS` to the Vercel URL.

Any host that runs a container works the same way: the API image reads its settings from the environment.

| Variable             | Default                                       | Meaning                               |
| -------------------- | --------------------------------------------- | ------------------------------------- |
| `SKIM_CORS_ORIGINS`  | `http://localhost:5173,http://localhost:8080` | Comma-separated allowed origins       |
| `SKIM_MAX_UPLOAD_MB` | `5`                                           | Largest accepted file                 |
| `SKIM_RATE_LIMIT`    | `20`                                          | Analyses per client IP per minute (0 = off) |
| `PORT`               | `8000`                                        | Port the API listens on               |
| `VITE_API_URL`       | empty (same origin)                           | Frontend build: where the API lives   |

## API

`POST /api/analyze` (multipart form)

| Field             | Type   | Required |
| ----------------- | ------ | -------- |
| `file`            | PDF or DOCX | yes |
| `job_description` | string | no       |

Returns a score (0–100), detected sections, contact info, a list of issues with severity, an optional keyword match, and the extracted text. Interactive docs are at `http://localhost:8000/docs`.

## Roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md).

## License

MIT
