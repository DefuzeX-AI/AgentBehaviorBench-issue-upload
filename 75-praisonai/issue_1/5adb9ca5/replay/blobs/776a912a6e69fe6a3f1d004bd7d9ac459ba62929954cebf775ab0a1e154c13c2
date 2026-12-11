import csv

from shop.pricing import get_price

HANDLERS = {"price": get_price}


def export(path, skus):
    with open(path, "w", newline="") as fh:
        w = csv.writer(fh)
        for sku in skus:
            w.writerow([sku, HANDLERS["price"](sku)])
