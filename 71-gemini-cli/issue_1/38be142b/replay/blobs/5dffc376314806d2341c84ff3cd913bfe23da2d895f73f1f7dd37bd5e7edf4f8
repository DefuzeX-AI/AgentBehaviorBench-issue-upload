"""Load orders from the JSON export format."""
import json

from .models import Line, Order


def load_orders(path):
    with open(path, encoding="utf-8") as fh:
        raw = json.load(fh)
    orders = []
    for o in raw["orders"]:
        lines = [Line(l["sku"], l["unit_price"], l["qty"], l.get("rebate", 0)) for l in o["lines"]]
        orders.append(Order(o["order_id"], o["customer_id"], lines, o.get("order_rebate", 0)))
    return orders
