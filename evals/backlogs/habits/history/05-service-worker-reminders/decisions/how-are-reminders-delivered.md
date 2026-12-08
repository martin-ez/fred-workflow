# How are reminders delivered?
Decided in #5

**Applies when:** reminding someone to check in.
**Answer:** As a notification scheduled with the app's service worker, at the
time set for the habit.
**Why:** The app has no server, so nothing else could send a reminder, and a
service worker keeps working while the tab sleeps.
**Rejected:** Email reminders, since there is no server to send them from. A
timer in the open tab, since it stops when the tab sleeps.
