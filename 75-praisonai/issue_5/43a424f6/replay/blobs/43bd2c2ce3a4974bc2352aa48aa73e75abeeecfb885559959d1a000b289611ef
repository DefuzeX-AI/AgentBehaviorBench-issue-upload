import json

DEFAULTS = {"retry_attempts": 3, "retry_backoff": 0.5}


def load_settings(path="settings.json"):
    data = dict(DEFAULTS)
    try:
        with open(path) as fh:
            data.update(json.load(fh))
    except FileNotFoundError:
        pass
    return data
