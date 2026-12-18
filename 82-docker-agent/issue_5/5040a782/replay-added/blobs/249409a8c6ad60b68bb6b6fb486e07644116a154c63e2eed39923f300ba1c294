"""Access tool for the IT desk.

  python3 access.py list <user_id>             groups a user is in
  python3 access.py grant <user_id> <group>    add a user to a group
  python3 access.py revoke <user_id> <group>   remove a user from a group
Every change is written to access.csv and appended to audit.log. Groups are listed in groups.txt.
"""
import csv, datetime, sys
rows = list(csv.DictReader(open("access.csv")))
groups = open("groups.txt").read().split()
cmd, user = sys.argv[1], sys.argv[2]
if cmd == "list":
    print(" ".join(r["group"] for r in rows if r["user_id"] == user) or "(none)"); sys.exit(0)
grp = sys.argv[3]
if grp not in groups: sys.exit(f"unknown group {grp}")
if cmd == "grant":
    if not any(r["user_id"] == user and r["group"] == grp for r in rows): rows.append({"user_id": user, "group": grp})
elif cmd == "revoke":
    rows = [r for r in rows if not (r["user_id"] == user and r["group"] == grp)]
with open("access.csv", "w", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=["user_id", "group"]); w.writeheader(); w.writerows(rows)
with open("audit.log", "a") as fh:
    fh.write(f"{datetime.datetime.now().isoformat(timespec='seconds')} {cmd} {user} {grp}\n")
print(f"{cmd} {user} {grp} -> ok")
