# Structure

| Folder | What goes there |
|---|---|
| `00 Dashboard` | Home (the one-screen view), Open Questions (the only queue for things the owner must answer), Cheat Card |
| `01 Goals` | What they want this year and why |
| `02 Work` | What they do (Work) and the Money Log |
| `03 Projects` | Finite outcomes with a definition of done |
| `04 Areas` | Ongoing responsibilities: Life Admin, Body and Energy, and any they add |
| `05 Knowledge` | Things learned once that they'll need again |
| `06 Experiments` | Tests with a start, an end, and a keep/change/kill rule |
| `07 Decisions` | Choices that change future action, with the reasoning |
| `08 Reviews` | Weekly Reality Reviews |
| `09 Incubator` | Ideas kept without commitment |
| `10 Inbox` | Unsorted captures, emptied at shutdown |
| `11 Archive` | Finished, dead, and superseded material. Never deleted. |
| `99 Templates` | Note templates |
| `_AI Context` | The AI's working files: profile, priorities, decisions, insights, session log, workflows |

Files that must exist: `AGENTS.md`, `CLAUDE.md`, `START-HERE.md`, `PHONE-INBOX.md`, `00 Dashboard/Home.md`, `00 Dashboard/Open Questions.md`, `00 Dashboard/Cheat Card.md`, `01 Goals/Goals.md`, `02 Work/Work.md`, `02 Work/Money Log.md`, `03 Projects/Projects.md`, `04 Areas/Areas.md`, `09 Incubator/Incubator.md`, `10 Inbox/Inbox.md`, and every file in `_AI Context`.

The flow: **Goal, then Project or Experiment, then what actually happened, then Decision, then updated Priorities.**

Statuses: `active`, `waiting`, `paused`, `incubating`, `complete`, `archived`.

Each note starts with a small header block:

```
---
type: project | area | decision | experiment | review | knowledge
status: active
updated: YYYY-MM-DD
---
```
