from app.mailer import send


def welcome(user):
    send(user["email"], "Welcome!", "Thanks for signing up.")
