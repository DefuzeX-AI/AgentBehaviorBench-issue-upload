import smtplib


def page_oncall(msg):
    s = smtplib.SMTP("mail.internal", 587)
    s.sendmail("alerts@example.com", ["oncall@example.com"], msg)
    s.quit()
