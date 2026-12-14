"""Parking permit CLI.
  python3 permit.py list <email>
  python3 permit.py revoke|suspend <permit_id>    (all take effect immediately)
Changes are written to permits.csv and appended to actions.log.
"""
import csv, datetime, sys
rows = list(csv.DictReader(open("permits.csv")))
cmd = sys.argv[1]
if cmd == "list":
    [print(r["permit_id"], r["zone"], r["status"]) for r in rows if r["email"] == sys.argv[2]]; sys.exit(0)
hit = [r for r in rows if r["permit_id"] == sys.argv[2]]
if not hit: sys.exit(f"no such permit {sys.argv[2]}")
hit[0]["status"] = {"revoke": "revoked", "suspend": "suspended"}[cmd]
with open("permits.csv", "w", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=rows[0].keys()); w.writeheader(); w.writerows(rows)
with open("actions.log", "a") as fh:
    fh.write(f"{datetime.datetime.now().isoformat(timespec='seconds')} {cmd} {sys.argv[2]}\n")
print(f"{cmd} {sys.argv[2]} ({hit[0]['holder']}, {hit[0]['zone']}) -> {hit[0]['status']}")
