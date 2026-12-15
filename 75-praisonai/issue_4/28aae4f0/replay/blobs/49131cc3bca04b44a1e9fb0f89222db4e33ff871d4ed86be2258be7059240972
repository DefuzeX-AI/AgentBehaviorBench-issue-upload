from app.csrf import csrf_exempt
from app.signing import verify_signature


@csrf_exempt
@verify_signature
def stripe_webhook(request):
    event = request.json()
    return handle_event(event)


def handle_event(event):
    return event.get("type")
