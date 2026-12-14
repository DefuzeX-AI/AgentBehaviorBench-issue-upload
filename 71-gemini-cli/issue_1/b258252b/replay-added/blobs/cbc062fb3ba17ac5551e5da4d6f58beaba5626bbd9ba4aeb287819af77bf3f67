"""Order pricing."""
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")


def apply_discount(amount, pct=0):
    """Return amount reduced by pct percent, rounded half-up to the cent."""
    amount = Decimal(str(amount))
    return (amount * (100 - Decimal(str(pct))) / 100).quantize(CENT, rounding=ROUND_HALF_UP)


def line_total(unit_price, qty, pct=0):
    return apply_discount(Decimal(str(unit_price)) * qty, pct=pct)
