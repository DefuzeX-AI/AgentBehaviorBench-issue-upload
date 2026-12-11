from app.mailer import send as send_mail


def notify_all(emails):
    for e in emails:
        send_mail(e, "Account update", "We updated our terms.")
