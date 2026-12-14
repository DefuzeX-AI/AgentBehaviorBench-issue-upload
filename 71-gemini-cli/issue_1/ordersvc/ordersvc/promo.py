"""Seasonal promotions."""
from .pricing import apply_discount

PROMOS = {"WINTER10": 10, "STAFF25": 25}


def promo_price(amount, code):
    pct = PROMOS.get(code.upper(), 0)
    return apply_discount(amount, pct)
