import os

import requests


def send_meeting_reminder(member, meeting):
    """Emails the member about tomorrow's meeting through Resend."""
    requests.post(
        "https://api.resend.com/emails",
        headers={"Authorization": f"Bearer {os.environ['RESEND_KEY']}"},
        json={
            "from": "Chapters <meetings@chapters.club>",
            "to": member["email"],
            "subject": f"Tomorrow: {meeting['book_title']}",
            "text": f"Your club meets tomorrow at {meeting['time']}, at {meeting['place']}.",
        },
        timeout=10,
    )
