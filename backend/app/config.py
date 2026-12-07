"""Runtime settings read from environment variables, so one image works in every environment."""

import os
from collections.abc import Mapping
from dataclasses import dataclass

DEFAULT_ORIGINS = "http://localhost:5173,http://localhost:8080"


@dataclass(frozen=True)
class Settings:
    cors_origins: list[str]
    max_upload_mb: float

    @property
    def max_upload_bytes(self) -> int:
        return int(self.max_upload_mb * 1024 * 1024)


def load_settings(env: Mapping[str, str] = os.environ) -> Settings:
    """Build settings from ``SKIM_*`` variables.

    SKIM_CORS_ORIGINS   comma-separated list of allowed origins
    SKIM_MAX_UPLOAD_MB  largest accepted file, in megabytes (default 5)
    """
    origins = env.get("SKIM_CORS_ORIGINS", DEFAULT_ORIGINS)
    return Settings(
        cors_origins=[o.strip().rstrip("/") for o in origins.split(",") if o.strip()],
        max_upload_mb=float(env.get("SKIM_MAX_UPLOAD_MB", "5")),
    )


settings = load_settings()
