# Contributing to Skimulator

Thanks for helping out! Bug reports, new ATS checks and UI fixes are all welcome.

## Getting set up

The quickest way to run everything is `docker compose up --build` (see the README). For
development you'll want the two services running directly so they reload on save:

```bash
# Backend: http://localhost:8000 (API docs at /docs)
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -e '.[dev]'
uvicorn app.main:app --reload

# Frontend: http://localhost:5173, proxies /api to the backend
cd frontend
npm install
npm run dev
```

## Before you open a pull request

CI runs all of these, so running them locally first saves a round trip:

```bash
cd backend && ruff check . && ruff format --check . && pytest
cd frontend && npm run lint && npm run format:check && npm test && npm run build
```

## Adding an ATS check

Checks live in `backend/app/checks.py`. Each one is a small function registered with
`@check` that receives a `CheckContext` and returns an `Issue`, a list of issues, or `None`:

```python
@check
def my_check(ctx: CheckContext) -> CheckResult:
    if "something wrong" not in ctx.parsed.text:
        return None
    return Issue(
        id="my-check",
        severity=Severity.warning,
        title="Short, specific title",
        detail="What the ATS does with this, and how to fix it.",
        section="experience",  # optional: lets the UI link to that section
    )
```

Please add a test in `backend/tests/`. `conftest.py` has helpers that generate PDF and DOCX
fixtures in code, so tests never depend on binary files checked into the repo.

## Guidelines

- **Never store uploads.** Files are processed in memory and discarded. Keep it that way.
- **Explain the why.** Issue details should say what a parser does wrong, not only what to change.
- **Commit messages** follow [Conventional Commits](https://www.conventionalcommits.org/):
  `feat(backend): ...`, `fix(frontend): ...`, `docs: ...`.
- **Real-world samples help.** If a resume parses badly, an anonymized copy (or a description
  of its layout and the tool that made it) is the most useful thing you can attach.
