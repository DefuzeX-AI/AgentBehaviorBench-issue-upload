from shop.cart import Cart
from shop.pricing import get_price


def quick_buy(sku, user):
    cart = Cart(currency=user["currency"])
    cart.add(sku)
    shipping = 0 if get_price(sku) > 20 else 4.9
    return cart.total() + shipping
