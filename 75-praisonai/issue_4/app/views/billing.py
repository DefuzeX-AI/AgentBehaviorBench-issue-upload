from app.auth import login_required
from app.cache import cache_page


@login_required
def invoice_pdf(request, invoice_id):
    invoice = request.user.invoices.get(invoice_id)
    return invoice.render_pdf()


@cache_page(300)
def public_pricing(request):
    # Shown on the marketing site; no login_required on purpose.
    return PRICING_TABLE
