---
name: refine
description: >
  Triage the open issues on your own, closing those done or obsolete, merging
  duplicates and moving to Ready those `decisions/` already answers, then ask
  the user for the decisions left, those that unlock the most first, each
  with suggested answers to pick from. Use when the user asks to triage,
  refine or decide issues, or to go through the inbox.
argument-hint: "[batch size] [area or milestone to focus on]"
---

# Refine

Settle on your own all that `decisions/` and the project's recent changes
already answer, then ask the user only for the decisions left, each with
answers to pick from.

1. **Gather** the open issues with their status, source, blockers, comments
   and place on the roadmap, kept to the user's focus if they named one.
   Skim what was merged since the oldest was filed, and read the records
   that bear on them, each named after the question it answers.
2. **Triage** them without the user, reading the code an issue touches when
   its title and body aren't enough:
   - **Close** an issue that is done or no longer applies after a later
     change. Close one asking for what a record rejected only if an agent
     filed it and gave no reason the record's Why no longer holds; otherwise
     move it to Needs decision, saying what the record decided and what
     changed.
   - **Merge** duplicates and issues with the same goal into the one further
     along, or else the older one, carrying over what the other adds, such
     as details, blockers and, if the user filed it, its source. Different
     means to that goal become a question on the issue kept, unless a record
     settles them.
   - **Refine** the Inbox issues left, and the Needs decision issues again
     in case a record or comment now answers their questions: settle what
     the workflow leaves to you, answer what you can from `decisions/`, and
     write the outcome on the issue. Move it to Ready if nothing is left for
     the user, otherwise to Needs decision, with each open question, its
     options and your recommendation. For an issue the user didn't ask for,
     whether it's worth doing is theirs too. With many issues, refine them
     in parallel with subagents, a few each, and apply what they return
     yourself.

   Never close an issue In progress or In review. Comment each change with a
   line saying why, linking the record, change or issue behind it, so it can
   be undone. When an issue closes in favour of one still open, point the
   issues it blocks at that one, so none is unblocked by mistake. If unsure
   that a close or merge is right, make it a question on the issue instead.
3. **Rank** the issues with questions left for the user, leaving out those
   skipped in this session, by what deciding them unlocks, judged across the
   project and not only from links: the issue becoming Ready and the issues
   waiting on it; what the user or agents could do that they can't now, such
   as checking their own work or previewing a branch; and what it opens up,
   such as something people can start using, a risk retired or several
   issues settled by one answer. Earlier stages of the roadmap count more.
   If none are left, go to the report.
4. **Ask** about the top four, or as many as the user asked for, in
   AskUserQuestion calls of up to four questions, an issue's questions in
   the same call. Head each question with the issue's id and make it stand
   on its own, since the dialog may hide your message: what the issue asks
   for, what is to be decided and what deciding it unlocks. Offer up to
   three answers, your recommendation first and marked "(Recommended)",
   each saying what it would mean, and **Skip** last, to leave the question
   for a later session; the dialog's own Other option takes an answer of the
   user's own. Dropping or merging the issue can be an answer. For an issue
   the user didn't ask for, Drop is one, and picking another accepts it.
   Show what an answer would look like, such as a data shape or a screen
   sketch, in its preview when that helps. Where the dialog isn't available,
   ask the same questions in your reply, in the same shape, and stop there.
5. **Apply** each answer: write it on the issue with what follows from it,
   and move the issue to Ready once no question is left. If an answer in the
   user's own words leaves something unclear, ask now. Drop or merge as the
   user chose, with a one-line comment giving their reason, and leave
   skipped questions on the issue. Then write the answer on any other issue
   it settles too, moving to Ready those with no question left.
6. **Report** what you closed, merged and made Ready on your own, each with
   its reason in a few words, so the user can undo any of it; what their
   answers made Ready; and what still waits on a decision. Then ask whether
   to sweep the next batch, saying how many issues remain, and if so go back
   to step 3.
