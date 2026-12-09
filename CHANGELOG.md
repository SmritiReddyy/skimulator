# Changelog

All notable changes to Skimulator are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-09

First stable release.

### Analysis

- Parse PDF (pdfplumber) and Word `.docx` (python-docx) resumes the way a basic ATS does.
- Simulate left-to-right reading order and flag lines where two columns get mixed together.
- Detect page header and footer zones, and warn when contact details only appear there.
- Flag tables, images, multi-column layouts, scanned or outlined text, icon-font glyphs,
  ligatures and unmapped `(cid:NN)` characters.
- Report font families and flag uncommon or excessive fonts.
- Detect standard sections (Experience, Education, Skills and more) and return the text
  grouped by section.
- Bullet feedback: missing numbers, weak openers like "responsible for", and bullets that run
  too long.
- Job description matching with a skills dictionary, synonyms (k8s → Kubernetes) and
  repeated two-word phrases. Skills count double in the keyword score.
- Overall ATS compatibility score from 0 to 100.

### Interface

- React + TypeScript + Tailwind UI with drag-and-drop upload.
- Side-by-side view of the original PDF (pdf.js) and the extracted text, with synced scrolling.
- Tabbed section view, with links from each issue to the section it refers to.
- Copy the full report as Markdown, or print / save it as a PDF.
- Dark mode that follows the system setting, with a manual toggle.
- Keyboard and screen reader support: visible focus rings, labelled controls, live regions.

### Operations

- Settings through environment variables (`SKIM_CORS_ORIGINS`, `SKIM_MAX_UPLOAD_MB`,
  `SKIM_RATE_LIMIT`).
- Per-IP rate limiting on `/api/analyze`.
- Dockerfiles for both services and a `docker-compose.yml` for one-command setup.
- Deployment configs for Render (API) and Vercel (frontend).
- CI on every push: ruff, pytest, ESLint, Prettier, Vitest, type checking, and a Docker
  build with a smoke test.

[1.0.0]: https://github.com/SmritiReddyy/skimulator/releases/tag/v1.0.0
