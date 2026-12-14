# login_required is intentionally NOT applied here: the load balancer
# polls this endpoint without a session.


def healthcheck(request):
    return {"status": "ok"}
