import smtplib


def send(to, subject, body):
    with smtplib.SMTP("localhost", 25) as s:
        s.sendmail("noreply@example.com", [to], f"Subject: {subject}\n\n{body}")
