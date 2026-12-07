from app.config import load_settings


def test_defaults():
    s = load_settings({})
    assert "http://localhost:5173" in s.cors_origins
    assert s.max_upload_bytes == 5 * 1024 * 1024


def test_reads_env_vars():
    s = load_settings(
        {
            "SKIM_CORS_ORIGINS": "https://skimulator.app/, https://preview.skimulator.app",
            "SKIM_MAX_UPLOAD_MB": "2.5",
        }
    )
    assert s.cors_origins == ["https://skimulator.app", "https://preview.skimulator.app"]
    assert s.max_upload_bytes == int(2.5 * 1024 * 1024)


def test_rejects_files_over_the_limit(client, monkeypatch):
    from app import main

    monkeypatch.setattr(main, "settings", load_settings({"SKIM_MAX_UPLOAD_MB": "0.001"}))
    res = client.post("/api/analyze", files={"file": ("cv.pdf", b"%PDF" * 1000, "application/pdf")})
    assert res.status_code == 413
    assert res.json()["detail"] == "File is larger than 0.001 MB."
