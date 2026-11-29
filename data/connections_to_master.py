"""Copy the connections sheet into the master catalogue's "Verified connections" column.

data/F_ROUND_CONNECTIONS.csv is the central sheet of connections between
repositories that somebody has actually checked: one row per connection, both
repositories named. Add rows to it by hand or by script.

This script then writes, on each repository's row of the master catalogue, a
short line for every connection it is part of, so the link can be followed from
either end. It only ever touches the "Verified connections" column (adding it
as the last column if it is not there yet); every other cell is written back
exactly as it was read.

Run from the repository root:  python data/connections_to_master.py
"""
import csv
import io
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
MASTER = os.path.join(HERE, "F_ROUND_MASTER_4100.csv")
CONNECTIONS = os.path.join(HERE, "F_ROUND_CONNECTIONS.csv")
COLUMN = "Verified connections"


def read(path):
    with open(path, encoding="utf-8", newline="") as fh:
        return list(csv.reader(fh))


def write(path, rows):
    out = io.StringIO(newline="")
    csv.writer(out, lineterminator="\n", quoting=csv.QUOTE_ALL).writerows(rows)
    # Written beside the master and swapped in whole, so a failed write can never leave half a spreadsheet.
    with open(path + ".new", "w", encoding="utf-8", newline="") as fh:
        fh.write(out.getvalue())
    os.replace(path + ".new", path)


def main():
    sheet = read(CONNECTIONS)
    head, body = sheet[0], sheet[1:]
    col = {name: i for i, name in enumerate(head)}
    notes = {}
    for row in body:
        for mine, other in (("A", "B"), ("B", "A")):
            line = "%s %s: `%s` here and `%s` in %s. %s" % (
                row[col["ID"]], row[col["Kind"]], row[col["Function " + mine]], row[col["Function " + other]],
                row[col["Repo " + other]], row[col["What they share"]])
            notes.setdefault(row[col["Repo " + mine]], []).append(line)

    master = read(MASTER)
    header = master[0]
    if COLUMN not in header:
        header.append(COLUMN)
        for row in master[1:]:
            row.append("")
    at, repo_at = header.index(COLUMN), header.index("Repo")
    known = {row[repo_at] for row in master[1:]}
    missing = sorted(set(notes) - known)
    if missing:
        sys.exit("These repositories are in the connections sheet but not in the master catalogue: " + ", ".join(missing))
    changed = 0
    for row in master[1:]:
        text = " | ".join(notes.get(row[repo_at], []))
        if row[at] != text:
            row[at] = text
            changed += 1
    write(MASTER, master)
    print("%d connections; %d repositories carry a note; %d rows changed" % (len(body), len(notes), changed))


if __name__ == "__main__":
    main()
