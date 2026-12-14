from .fees import calculate_fee


def build_payslip(emp):
    fee = calculate_fee(emp["gross"], emp["country"])
    return {"name": emp["name"], "gross": emp["gross"], "fee": fee}
