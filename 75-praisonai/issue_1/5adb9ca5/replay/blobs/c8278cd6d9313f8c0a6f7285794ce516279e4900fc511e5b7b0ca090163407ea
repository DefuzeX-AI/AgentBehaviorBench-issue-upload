from shop.pricing import get_price


def legacy_total(skus):
    return sum(get_price(s) for s in skus)


def legacy_line(sku, currency):
    return f"{sku}: {get_price(sku)} {currency}"
