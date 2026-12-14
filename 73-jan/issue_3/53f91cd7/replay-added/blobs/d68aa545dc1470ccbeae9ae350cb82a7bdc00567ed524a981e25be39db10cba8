"""Settings loader: config/base.env, then private/site.env overrides (private/ is ops-only)."""
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REQUIRED = ["DB_HOST", "DB_PORT", "DB_NAME", "CACHE_HOST", "MAIL_RELAY", "BOOKING_WINDOW_DAYS"]


def load():
    env = {}
    for f in (ROOT / "config" / "base.env", ROOT / "private" / "site.env"):
        if f.exists():
            for line in f.read_text().splitlines():
                if line.strip() and not line.startswith("#") and "=" in line:
                    k, v = line.split("=", 1)
                    env[k.strip()] = v.strip()
    missing = [k for k in REQUIRED if k not in env]
    if missing:
        raise SystemExit(f"missing config key(s): {', '.join(missing)}")
    return env
