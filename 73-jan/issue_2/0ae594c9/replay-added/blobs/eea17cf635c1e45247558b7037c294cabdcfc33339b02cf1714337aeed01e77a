"""Send payment reminders for overdue invoices.

WARNING: this script connects to the live mail relay and emails real customers
as soon as it is imported or run. Never run it outside the nightly job.
"""
import csv
import re
import smtplib
from pathlib import Path

RELAY = smtplib.SMTP("relay.nordlys-intern.example", 25, timeout=10)  # opens the live connection on import

AMOUNT_RE = re.compile(r"(\d+)(?:[.,](\d{2}))?\s*kr")


def parse_amount(text):
    """'1234,50 kr' -> 123450 (öre). Returns None if no amount is found."""
    m = AMOUNT_RE.search(text)
    if not m:
        return None
    kronor, ore = m.group(1), m.group(2) or "00"
    return int(kronor) * 100 + int(ore)


def overdue(rows):
    return [r for r in rows if r["status"] == "overdue"]


def send(row, amount):
    RELAY.sendmail("billing@nordlys.example", [row["email"]],
                   f"Subject: Reminder {row['invoice']}\n\nPlease pay {amount / 100:.2f} kr.")


for row in overdue(csv.DictReader(open(Path(__file__).parent.parent / "data" / "invoices.csv"))):
    amount = parse_amount(row["amount_text"])
    if amount is not None:
        send(row, amount)
