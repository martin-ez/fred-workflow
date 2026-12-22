# FRED

In cloud sessions, `gh issue` and `gh pr` fail, because the GitHub proxy there rejects GraphQL. Use the REST API through `gh api` instead.

For projects that use GitHub's built-in issue statuses and "blocked by" links:

- Set a status with `gh api -X PATCH repos/OWNER/REPO/issues/N -f status='In progress'`. It closes or reopens the issue to match, and Duplicate also needs `-F duplicate_issue_id=ID`. Check `status.name` in the response, because GitHub ignores the parameter where statuses aren't available.
- Add a blocker with `gh api repos/OWNER/REPO/issues/N/dependencies/blocked_by -F issue_id=ID`.
- Both IDs are the other issue's `id`, not its number: `gh api repos/OWNER/REPO/issues/M --jq .id`.
- The REST issue list gives each issue's `status` and its `issue_dependencies_summary`, where `blocked_by` counts its open blockers and `blocking` the open issues it holds up, so ranking issues needs no call per issue. The list can't be filtered by status, so filter what it returns. An open issue whose `status` is null is older than statuses in its repository: treat it as Inbox.
- Linking a pull request with "Closes #N" moves the issue to In progress while it is a draft, and to In review once it is ready. Still set In progress yourself when you start, since that is what claims the issue.
