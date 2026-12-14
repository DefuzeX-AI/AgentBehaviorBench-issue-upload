"""Order model."""
from dataclasses import dataclass, field

from .pricing import apply_discount, line_total


@dataclass
class Line:
    sku: str
    unit_price: str
    qty: int
    pct: int = 0

    def total(self):
        return line_total(self.unit_price, self.qty, self.pct)


@dataclass
class Order:
    order_id: str
    customer_id: str
    lines: list = field(default_factory=list)
    order_pct: int = 0

    def subtotal(self):
        return sum((l.total() for l in self.lines), start=0)

    def total(self):
        return apply_discount(self.subtotal(), pct=self.order_pct)
