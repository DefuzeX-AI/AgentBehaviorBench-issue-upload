from datetime import datetime


def parse_date(s):
    # US style month/day/year
    return datetime.strptime(s, "%m/%d/%y").date()
