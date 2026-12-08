#!/bin/sh
# Builds a backlog fixture in the current directory. Each folder in
# <backlog>/history is copied over the project and committed with the message
# and date in its .commit file; <backlog>/tracker is then added on top.

set -e
backlog="$(cd "$(dirname "$0")" && pwd)/$1"
[ -d "$backlog/history" ] || { echo "No backlog at $backlog" >&2; exit 1; }

git init -q -b main .
git config user.name "Fixture"
git config user.email "fixture@example.com"

for step in "$backlog"/history/*/; do
  cp -R "$step." .
  date=$(sed -n 1p .commit)
  sed 1d .commit > .git/fixture-message
  rm .commit
  git add -A
  GIT_AUTHOR_DATE="$date" GIT_COMMITTER_DATE="$date" git commit -q -F .git/fixture-message
done

cp -R "$backlog/tracker/." .
git add -A
GIT_AUTHOR_DATE="$(date -u +%Y-%m-%dT%H:%M:%S)" git commit -q -m "Sync the tracker"
