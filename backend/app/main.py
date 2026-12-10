import math

from fastapi import Depends, FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from .bullets import analyze_bullets
from .characters import font_families
from .checks import run_checks, score
from .config import settings
from .keywords import match_keywords
from .models import AnalysisResult, TextLine
from .parsers import UnsupportedFormat, parse_document
from .ratelimit import RateLimiter
from .sections import detect_contact, detect_sections, section_blocks

app = FastAPI(title="Skimulator", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)


limiter = RateLimiter(settings.rate_limit)


def rate_limit(request: Request) -> None:
    # Behind a proxy, uvicorn's --proxy-headers puts the real client IP here.
    key = request.client.host if request.client else "unknown"
    retry_after = limiter.check(key)
    if retry_after is not None:
        raise HTTPException(
            429,
            "Too many resumes analyzed in the last minute. Try again shortly.",
            headers={"Retry-After": str(math.ceil(retry_after))},
        )


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "version": app.version}


@app.post("/api/analyze", response_model=AnalysisResult, dependencies=[Depends(rate_limit)])
async def analyze(
    file: UploadFile = File(...),
    job_description: str = Form(""),
) -> AnalysisResult:
    data = await file.read()
    if len(data) > settings.max_upload_bytes:
        raise HTTPException(413, f"File is larger than {settings.max_upload_mb:g} MB.")
    try:
        parsed = parse_document(data, file.filename or "")
    except UnsupportedFormat as exc:
        raise HTTPException(415, "Only PDF and DOCX files are supported.") from exc
    except Exception as exc:  # parsers raise a variety of errors on malformed input
        raise HTTPException(422, "Could not read this file.") from exc

    sections = detect_sections(parsed.text)
    contact = detect_contact(parsed.text)
    issues = run_checks(parsed, sections, contact)

    return AnalysisResult(
        score=score(issues),
        page_count=parsed.page_count,
        word_count=len(parsed.text.split()),
        contact=contact,
        sections=sections,
        section_blocks=section_blocks(parsed.body_text or parsed.text),
        fonts=font_families(parsed.fonts),
        issues=issues,
        bullets=analyze_bullets(parsed.body_text or parsed.text),
        keywords=match_keywords(parsed.text, job_description) if job_description.strip() else None,
        extracted_text=parsed.text,
        lines=[
            TextLine(
                page=ln.page,
                top=ln.top,
                x0=ln.x0,
                text=ln.text,
                scrambled=ln.scrambled,
                zone=ln.zone,
            )
            for ln in parsed.lines
        ],
    )
