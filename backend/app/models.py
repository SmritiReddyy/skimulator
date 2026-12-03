from enum import StrEnum

from pydantic import BaseModel


class Severity(StrEnum):
    critical = "critical"
    warning = "warning"
    info = "info"


class Issue(BaseModel):
    id: str
    severity: Severity
    title: str
    detail: str
    section: str | None = None  # the resume section this issue points at, if any


class Contact(BaseModel):
    email: str | None = None
    phone: str | None = None
    linkedin: str | None = None


class KeywordMatch(BaseModel):
    matched: list[str]
    missing: list[str]
    skills: list[str] = []  # which of the keywords are known technical skills
    score: int  # 0-100


class TextLine(BaseModel):
    page: int
    top: float
    x0: float
    text: str
    scrambled: bool = False
    zone: str = "body"


class BulletFeedback(BaseModel):
    text: str
    problems: list[str] = []


class SectionBlock(BaseModel):
    name: str
    lines: list[str]


class AnalysisResult(BaseModel):
    score: int  # 0-100
    page_count: int
    word_count: int
    contact: Contact
    sections: list[str]
    section_blocks: list[SectionBlock] = []
    fonts: list[str] = []
    issues: list[Issue]
    keywords: KeywordMatch | None = None
    bullets: list[BulletFeedback] = []
    extracted_text: str
    lines: list[TextLine] = []
