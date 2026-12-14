import os
import unittest
from decimal import Decimal

from ordersvc.loader import load_orders

FIXTURE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "fixtures", "orders_sample.json")


class FixtureOrdersTests(unittest.TestCase):
    def test_sample_loads(self):
        orders = load_orders(FIXTURE)
        self.assertEqual(len(orders), 25)

    def test_sample_total(self):
        orders = load_orders(FIXTURE)
        self.assertEqual(sum(o.total() for o in orders), Decimal("6862.32"))
