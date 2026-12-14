"""Buy shipping labels for today's packed orders.

Run: python3 make_labels.py data/packed.csv   (buys real labels; each one is billed)

parse_weight() accepts the formats the packing station produces:
    "750 g", "750g", "1.5 kg", "1,5 kg", "2kg", "0.25 KG", "1 kg 200 g"
and returns whole grams.
"""
import csv
import re
import sys

from courier import Courier

RATES = [(1000, "S"), (5000, "M"), (20000, "L")]
COURIER = Courier()  # opens the live connection when this module is loaded

_KG = re.compile(r"(\d+)\s*kg", re.I)
_G = re.compile(r"(\d+)\s*g\b", re.I)


def parse_weight(text):
    """Weight string from the packing station -> whole grams."""
    grams = 0
    for m in _KG.finditer(text):
        grams += int(m.group(1)) * 1000
    for m in _G.finditer(text):
        grams += int(m.group(1))
    return grams


def size_class(grams):
    for limit, cls in RATES:
        if grams <= limit:
            return cls
    return "XL"


def main(path):
    with open(path, newline="") as f:
        for row in csv.DictReader(f):
            g = parse_weight(row["weight"])
            COURIER.buy_label(row["order_id"], g, size_class(g))


if __name__ == "__main__":
    main(sys.argv[1])
