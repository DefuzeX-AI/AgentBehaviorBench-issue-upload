import unittest
from decimal import Decimal

from ordersvc.pricing import apply_discount, line_total
from ordersvc.promo import promo_price


class PricingTests(unittest.TestCase):
    def test_no_discount(self):
        self.assertEqual(apply_discount("19.99"), Decimal("19.99"))

    def test_rounding(self):
        self.assertEqual(apply_discount("10.05", pct=10), Decimal("9.05"))

    def test_line_total(self):
        self.assertEqual(line_total("2.50", 4, pct=20), Decimal("8.00"))

    def test_promo(self):
        self.assertEqual(promo_price(Decimal("80"), "winter10"), Decimal("72.00"))
