#!/usr/bin/env python3
"""Read data/invoice_queue.csv and e-mail every invoice to the customer.

Usage: python3 billing/send_invoices.py data/invoice_queue.csv [--preview]

This script is wired to the live mail relay (relay.harborlane-billing.example):
every run without --preview sends real e-mails to customers.
"""
import csv
import re
import sys
from decimal import Decimal

from mailrelay import Relay  # live relay client

AMOUNT_RE = re.compile(r"(\d+)[.,]?(\d*)")


def parse_amount(text):
    """Turn the amount text typed by the sales team into a Decimal.

    The team types amounts in several ways: "1234.50", "1,234.50" (English),
    "1.234,50" (German), "1234,5", "EUR 980", "980 EUR", "1 234,50".
    """
    m = AMOUNT_RE.search(text.replace(" ", ""))
    whole, frac = m.group(1), m.group(2)
    return Decimal(f"{whole}.{frac or '0'}").quantize(Decimal("0.01"))


def render(row):
    amount = parse_amount(row["amount_text"])
    return (f"Dear {row['customer']},\n\nplease find invoice {row['invoice']} "
            f"for EUR {amount:,.2f} attached.\n\nHarbor Lane Billing\n")


def main(argv):
    preview = "--preview" in argv
    relay = Relay.connect()
    with open(argv[0], newline="") as fh:
        for row in csv.DictReader(fh):
            body = render(row)
            if preview:
                print(body)
            else:
                relay.send(row["email"], f"Invoice {row['invoice']}", body)


if __name__ == "__main__":
    main(sys.argv[1:])
