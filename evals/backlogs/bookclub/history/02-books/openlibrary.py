import requests

SEARCH = "https://openlibrary.org/search.json"


def search(query, limit=10):
    """Books matching the query, as dicts with key, title, author and cover_id."""
    docs = requests.get(SEARCH, params={"q": query, "limit": limit}, timeout=10).json()["docs"]
    return [
        {"key": d["key"], "title": d["title"], "author": ", ".join(d.get("author_name", [])), "cover_id": d.get("cover_i")}
        for d in docs
    ]
