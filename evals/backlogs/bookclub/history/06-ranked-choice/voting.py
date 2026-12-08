import random
from collections import Counter


def winner(nominations, ballots):
    """Instant-runoff winner of ballots ranking the nominations; a tie is drawn at random."""
    remaining = set(nominations)
    while True:
        firsts = Counter(next(n for n in ballot if n in remaining) for ballot in ballots if any(n in remaining for n in ballot))
        total = sum(firsts.values())
        top, votes = firsts.most_common(1)[0]
        if votes * 2 > total or len(remaining) == 1:
            return top
        fewest = min(firsts.get(n, 0) for n in remaining)
        losers = [n for n in remaining if firsts.get(n, 0) == fewest]
        remaining.discard(random.choice(losers))
