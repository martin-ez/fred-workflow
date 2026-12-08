#!/bin/sh
. "$(dirname "$0")/helpers.sh"
build="$root/evals/backlogs/build.sh"

for backlog in "$root"/evals/backlogs/*/; do
  name=$(basename "$backlog")
  project="$work/$name"
  mkdir "$project"
  (cd "$project" && sh "$build" "$name")
  steps=$(ls -d "$backlog"history/*/ | wc -l)

  check "$name: each history step becomes a commit, then the tracker" "$((steps + 1))" \
    "$(git -C "$project" rev-list --count HEAD)"
  check "$name: the first commit is the first step's" "$(sed -n 2p "$(ls -d "$backlog"history/*/ | head -n 1).commit")" \
    "$(git -C "$project" log --reverse --format=%s | head -n 1)"
  check "$name: a step is committed on its date" "$(sed -n 1p "$(ls -d "$backlog"history/*/ | head -n 1).commit")" \
    "$(git -C "$project" log --reverse --format=%ad --date=format:%Y-%m-%dT%H:%M:%S | head -n 1)"
  check "$name: the tracker comes last" "Sync the tracker" "$(git -C "$project" log -1 --format=%s)"
  check "$name: the project has its FRED settings" "present" \
    "$([ -f "$project/.claude/fred.md" ] && echo present || echo absent)"
  check "$name: every issue is in the project" "$(ls "$backlog"tracker/issues | wc -l)" "$(ls "$project/issues" | wc -l)"
  check "$name: nothing is left uncommitted" "" "$(git -C "$project" status --porcelain)"
  check "$name: no commit file is left in the project" "" "$(cd "$project" && find . -name .commit -not -path './.git/*')"
done

mkdir "$work/unknown"
output=$(cd "$work/unknown" && sh "$build" unknown 2>&1)
check "an unknown backlog fails" "1" "$?"
check_contains "and says it doesn't exist" "No backlog at" "$output"

finish
