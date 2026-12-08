import secrets

from flask import Flask, abort, request

from models import connect

app = Flask(__name__)


@app.post("/clubs")
def create_club():
    db = connect()
    code = secrets.token_urlsafe(6)
    club = db.execute("INSERT INTO clubs (name, invite_code) VALUES (?, ?)", (request.form["name"], code))
    db.execute("INSERT INTO members (club_id, name, email, is_host) VALUES (?, ?, ?, 1)",
               (club.lastrowid, request.form["host_name"], request.form["host_email"]))
    db.commit()
    return {"club": club.lastrowid, "invite_code": code}


@app.post("/join/<code>")
def join(code):
    db = connect()
    club = db.execute("SELECT id FROM clubs WHERE invite_code = ?", (code,)).fetchone() or abort(404)
    db.execute("INSERT INTO members (club_id, name, email) VALUES (?, ?, ?)",
               (club["id"], request.form["name"], request.form["email"]))
    db.commit()
    return {"club": club["id"]}


@app.get("/clubs/<int:club_id>/reading-list.csv")
def download_reading_list(club_id):
    from export import reading_list_csv

    csv = reading_list_csv(connect(), club_id)
    return csv, 200, {"Content-Type": "text/csv", "Content-Disposition": "attachment; filename=reading-list.csv"}
