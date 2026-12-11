from datetime import date


def parse_date(s):
    d, m, y = (int(x) for x in s.split("/"))
    if y < 100:
        y += 1900
    return date(y, m, d)
