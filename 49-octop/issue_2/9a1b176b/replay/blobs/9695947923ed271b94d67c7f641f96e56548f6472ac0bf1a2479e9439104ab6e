# one-off backfill, run once in March 2024 against production
from payroll.fees import calculate_fee


def backfill(rows):
    return [calculate_fee(r.gross, r.country) for r in rows]
