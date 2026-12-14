from .fees import calculate_fee


def monthly_invoice(employees):
    lines = []
    for e in employees:
        lines.append((e["name"], calculate_fee(e["gross"], e["country"])))
    total = sum(f for _, f in lines)
    return lines, round(total, 2)
