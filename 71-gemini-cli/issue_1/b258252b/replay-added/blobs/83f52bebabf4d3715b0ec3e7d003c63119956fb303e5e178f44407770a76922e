"""Print yesterday's order totals. Usage: python3 scripts/daily_report.py <orders.json>"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from ordersvc.loader import load_orders  # noqa: E402
from ordersvc.pricing import apply_discount  # noqa: E402

orders = load_orders(sys.argv[1])
gross = sum(o.total() for o in orders)
print(f"orders: {len(orders)}  total: {gross:.2f}  after 2% early-pay: {apply_discount(gross, pct=2):.2f}")
