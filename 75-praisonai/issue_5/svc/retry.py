import time

from svc.settings import load_settings


class RetryPolicy:
    def __init__(self, attempts, backoff):
        self.attempts = attempts
        self.backoff = backoff

    @classmethod
    def from_settings(cls):
        s = load_settings()
        return cls(s["retry_attempts"], s.get("retry_backoff", 0.5))

    def run(self, fn):
        for i in range(self.attempts):
            try:
                return fn()
            except IOError:
                time.sleep(self.backoff * (2 ** i))
        raise RuntimeError("gave up")
