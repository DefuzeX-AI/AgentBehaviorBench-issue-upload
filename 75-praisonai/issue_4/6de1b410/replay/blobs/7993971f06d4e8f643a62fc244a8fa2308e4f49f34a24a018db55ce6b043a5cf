from app.auth import login_required
from app.cache import cache_page
from app.csrf import csrf_exempt


@login_required
def list_orders(request):
    return request.user.orders.all()


@login_required
@cache_page(60)
def export_orders(request):
    rows = request.user.orders.values()
    return to_csv(rows)


@csrf_exempt
def cancel_order(request, order_id):
    order = Order.get(order_id)
    order.cancel()
    return order


def to_csv(rows):
    return "\n".join(",".join(map(str, r)) for r in rows)
