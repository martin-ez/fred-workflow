# Where are habits and check-ins stored?
Decided in #1

**Applies when:** saving or reading habits and check-ins.
**Answer:** On the device, in IndexedDB. There are no accounts.
**Why:** People track private habits. Keeping them on the device means there
is nothing to sign up for and nothing to leak.
**Rejected:** Syncing through Firebase, since it needs accounts and puts
private habits on a server.
