from app.ratelimit import rate_limit


@rate_limit(per_minute=30)
def search(request):
    """Full-text search. Anonymous users get the same results as
    logged-in ones, so login_required is not used here."""
    q = request.GET.get("q", "")
    return Index.query(q)
