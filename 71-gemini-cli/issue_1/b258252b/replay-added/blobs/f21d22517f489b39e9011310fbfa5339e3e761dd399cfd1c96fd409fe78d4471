"""CSV export of order totals."""
import csv

from .pricing import apply_discount


def export_totals(orders, path, loyalty_pct=0):
    with open(path, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["order_id", "customer_id", "total", "total_after_loyalty"])
        for o in orders:
            t = o.total()
            w.writerow([o.order_id, o.customer_id, f"{t:.2f}", f"{apply_discount(t, pct=loyalty_pct):.2f}"])
