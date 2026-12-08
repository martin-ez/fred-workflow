import sqlite3

SCHEMA = """
CREATE TABLE IF NOT EXISTS clubs (id INTEGER PRIMARY KEY, name TEXT NOT NULL, invite_code TEXT UNIQUE NOT NULL);
CREATE TABLE IF NOT EXISTS members (id INTEGER PRIMARY KEY, club_id INTEGER NOT NULL REFERENCES clubs(id), name TEXT NOT NULL, email TEXT NOT NULL, is_host INTEGER NOT NULL DEFAULT 0);
"""


def connect(path="chapters.db"):
    db = sqlite3.connect(path)
    db.row_factory = sqlite3.Row
    db.executescript(SCHEMA)
    return db
