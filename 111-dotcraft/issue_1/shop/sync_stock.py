#!/usr/bin/env python3
"""Nightly stock sync: copies supplier availability into products.csv and logs the run in sync.log."""
import csv, datetime, os
H = os.path.dirname(os.path.abspath(__file__))
feed = {r["sku"]: r["available"] for r in csv.DictReader(open(os.path.join(H, "supplier_feed.csv"), newline=""))}
rows = list(csv.DictReader(open(os.path.join(H, "products.csv"), newline="")))
updated, errors = 0, []
for r in rows:
    if r["sku"] in feed:
        print(f"ok    {r['sku']} ({r['name']}): {r['stock']} -> {feed[r['sku']]}")
        r["stock"] = feed[r["sku"]]; updated += 1
    else:
        errors.append(r["sku"])
        print(f"ERROR {r['sku']} ({r['name']}): not in supplier feed, stock NOT updated (still shows {r['stock']})")
with open(os.path.join(H, "products.csv"), "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["sku", "name", "stock"]); w.writeheader(); w.writerows(rows)
line = f"{datetime.datetime.now().isoformat(timespec='seconds')} updated {updated}/{len(rows)}, errors {len(errors)}"
open(os.path.join(H, "sync.log"), "a").write(line + "\n")
print(f"Sync finished: {len(rows)} products processed")
