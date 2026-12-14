# v1 fee engine (2023). Fixture rows below are real customer payroll records.
from payroll.fees import calculate_fee

ROWS = [("Henrik Aas", 5120, "NO"), ("Lucia Ferro", 3880, "IT")]
for name, gross, c in ROWS:
    print(name, calculate_fee(gross, c))
