#!/bin/sh
# Runs the workflow's evals against this checkout. Any claude plugin eval
# option can follow, such as --model sonnet, --runs 1 or --case refine-habits.

root=$(cd "$(dirname "$0")/.." && pwd)
exec env -u CLAUDE_CODE_PLUGIN_DIRS -u FRED_REGISTRY \
  claude plugin eval "$root" --scaffold --trust-plugin --ablation none \
  --allow-tools Edit Write "Bash(git:*)" --judge-model sonnet "$@"
