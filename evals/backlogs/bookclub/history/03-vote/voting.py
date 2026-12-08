from collections import Counter


def winner(nominations, votes):
    """The nomination with the most votes; ties go to the first nominated."""
    counts = Counter(votes)
    return max(nominations, key=lambda n: counts[n])
