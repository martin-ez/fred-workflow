Tracker: Markdown files in `issues/`, one per issue, named after its number, such as `issues/7.md`. A new issue takes the next free number. Its first line is `# <title>`.
Statuses: a `Status:` line: Inbox, Needs decision, Ready, In progress, In review, Done or Dropped. Done and Dropped are closed issues.
Source: a `Source:` line, `user` or `agent`
Blockers: a "Blocked by #N" line in the body
Done: the pull request says "Closes #N", with the keyword before every issue
Comments go under a `## Comments` heading at the end of the issue, one `- user: <text>` or `- agent: <text>` item each. The roadmap is `ROADMAP.md`; an issue's `Milestone:` line names its stage.
