from app.auth import login_required


def _dashboard(request):
    stats = collect_stats()
    return render("admin/dashboard.html", stats)


dashboard = login_required(_dashboard)


def collect_stats():
    return {"users": 0, "orders": 0}
