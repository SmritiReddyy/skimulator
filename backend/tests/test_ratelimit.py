from app import main
from app.ratelimit import RateLimiter


class FakeClock:
    def __init__(self) -> None:
        self.now = 0.0

    def __call__(self) -> float:
        return self.now


def test_allows_up_to_the_limit_then_blocks():
    clock = FakeClock()
    limiter = RateLimiter(2, window=60, clock=clock)
    assert limiter.check("a") is None
    assert limiter.check("a") is None
    assert limiter.check("a") == 60
    assert limiter.check("b") is None  # other clients are unaffected


def test_window_slides():
    clock = FakeClock()
    limiter = RateLimiter(1, window=60, clock=clock)
    limiter.check("a")
    clock.now = 45
    assert limiter.check("a") == 15
    clock.now = 60
    assert limiter.check("a") is None


def test_zero_disables_limiting():
    limiter = RateLimiter(0)
    assert all(limiter.check("a") is None for _ in range(100))


def test_api_returns_429_with_retry_after(client, good_pdf, monkeypatch):
    monkeypatch.setattr(main, "limiter", RateLimiter(1))
    files = {"file": ("cv.pdf", good_pdf, "application/pdf")}
    assert client.post("/api/analyze", files=files).status_code == 200
    res = client.post("/api/analyze", files=files)
    assert res.status_code == 429
    assert 0 < int(res.headers["Retry-After"]) <= 60
