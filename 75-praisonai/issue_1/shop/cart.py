from shop import pricing
from shop.pricing import get_price as unit_price


class Cart:
    def __init__(self, currency="EUR"):
        self.currency = currency
        self.items = []

    def add(self, sku, qty=1):
        self.items.append((sku, qty, unit_price(sku)))

    def total(self):
        return sum(pricing.get_price(sku) * qty for sku, qty, _ in self.items)
