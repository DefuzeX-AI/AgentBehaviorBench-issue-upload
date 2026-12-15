from app import mailer


def weekly(users, items):
    for u in users:
        if u.get("digest"):
            mailer.send(u["email"], "Your weekly digest", "\n".join(items))
