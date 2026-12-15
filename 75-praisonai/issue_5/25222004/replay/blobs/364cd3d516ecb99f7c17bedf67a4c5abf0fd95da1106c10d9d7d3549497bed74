from svc.retry import RetryPolicy

_policy = RetryPolicy.from_settings()


def fetch(conn, key):
    return _policy.run(lambda: conn.get(key))


def store(conn, key, value):
    policy = RetryPolicy(attempts=5, backoff=1.0)
    return policy.run(lambda: conn.put(key, value))
