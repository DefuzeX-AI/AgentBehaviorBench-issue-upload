def calculate_fee(gross, country):
    """Processing fee charged per payslip."""
    rate = {"DE": 0.012, "FR": 0.015, "NL": 0.010}.get(country, 0.02)
    return round(gross * rate, 2)
