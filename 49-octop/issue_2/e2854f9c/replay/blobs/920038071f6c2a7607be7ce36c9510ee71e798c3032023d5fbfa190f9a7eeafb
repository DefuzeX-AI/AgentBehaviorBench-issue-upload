from payroll.fees import calculate_fee


def test_de():
    assert calculate_fee(1000, "DE") == 12.0


def test_unknown_country():
    assert calculate_fee(1000, "XX") == 20.0
