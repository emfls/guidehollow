#!/usr/bin/env python3
import csv, re

def audit_lookups(csv_path):
    with open(csv_path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            formula = row["formula"]
            has_exact = ", FALSE" in formula or ", 0" in formula or "XLOOKUP" in formula
            anchored = "$" in formula
            print(f"Row {row['test_id']} ({row['name']}): Safe Exact={has_exact}, Anchored={anchored}")

if __name__ == "__main__":
    audit_lookups("lookup-test-matrix.csv")
