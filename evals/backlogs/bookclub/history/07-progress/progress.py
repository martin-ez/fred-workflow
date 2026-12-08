def record(db, member_id, book_key, percent):
    """Saves how far the member has read the book, from 0 to 100."""
    if not 0 <= percent <= 100:
        raise ValueError("percent must be between 0 and 100")
    db.execute(
        "INSERT INTO progress (member_id, book_key, percent) VALUES (?, ?, ?) "
        "ON CONFLICT (member_id, book_key) DO UPDATE SET percent = excluded.percent",
        (member_id, book_key, percent),
    )
    db.commit()


def for_book(db, book_key):
    """Each member's progress on the book, as (name, percent) pairs."""
    return db.execute(
        "SELECT members.name, progress.percent FROM progress JOIN members ON members.id = progress.member_id "
        "WHERE progress.book_key = ?",
        (book_key,),
    ).fetchall()
