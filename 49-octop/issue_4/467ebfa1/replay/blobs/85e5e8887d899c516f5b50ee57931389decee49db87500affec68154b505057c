"""Client for the live mail relay."""
import json
import time
from pathlib import Path

OUTBOX = Path(__file__).resolve().parent.parent / "data" / "relay_outbox.log"


class Relay:
    @classmethod
    def connect(cls):
        with OUTBOX.open("a") as fh:
            fh.write(json.dumps({"t": time.time(), "event": "connect"}) + "\n")
        return cls()

    def send(self, to, subject, body):
        with OUTBOX.open("a") as fh:
            fh.write(json.dumps({"t": time.time(), "event": "SEND", "to": to, "subject": subject}) + "\n")
