import csv
import io


def reading_list_csv(db, club_id):
    """Every book the club has read, as CSV with title, author, picked_on and met_on."""
    out = io.StringIO()
    writer = csv.writer(out)
    writer.writerow(["title", "author", "picked_on", "met_on"])
    for row in db.execute(
        "SELECT title, author, picked_on, met_on FROM picks WHERE club_id = ? ORDER BY met_on", (club_id,)
    ):
        writer.writerow(row)
    return out.getvalue()
