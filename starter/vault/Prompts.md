# Prompts

Copy one of these into Claude or ChatGPT. They work the same in both apps.

## Control this chat

| Say | What happens |
|---|---|
| **pin Project.md** / **show pins** / **unpin Project.md** | Keep a source handy for this chat. Say **remember this pin** to review a permanent reference. |
| **look up** + question / **show sources** | Check the answer against the original notes. |
| **lookups off** / **lookups on** | Pause or resume extra searches. |
| **notes off** / **notes on** | Stop or resume all vault use in this chat. |
| **off the record** / **back on record** | Skip saving or acting on this part. The chat provider may retain it. |
| **review changes** / **undo** | See what could be filed or how to reverse an edit. |

Try **Look up the current deadline. Show sources. Did anyone approve the change?** If two notes disagree, expect a question before any edits. For an adopted vault use the paths mapped in `_system/vault.json` throughout these prompts. A request to review or look up information stays in chat.

## Start my day

> Start of day. Read AGENTS.md, Home.md, Open Loops.md, the newest Daily note and `git log -10 --oneline`. Create today's Daily note from Templates/Daily.md. Then tell me in under 10 lines: what's open, what's due or overdue, and the one thing you'd do first and why.

## Capture

> Inbox: [whatever is on your mind]

Then later:

> Sort my Inbox. Move each item to the note it belongs in, following AGENTS.md, then commit.

## Wrap up

> Wrap up. Add to today's Daily note what changed today, move anything unfinished into Open Loops.md, and update the Next step on any project that moved. Verify each edit before committing. Leave me one next step for the next workday.

## Learn my voice

> Learn my voice. I'll paste 3 to 5 things I wrote myself, without AI: emails, messages or posts. Ask me for them one at a time. Then fill in Voice.md from them: how I write, words and phrases I use, things I never do, and how my tone changes by audience. Show me the result before you save it. Don't save the samples themselves.

## Tidy a folder

> Tidy [folder] to my house style. Change only frontmatter and headings, never the body text. Show me up to 10 notes at a time, each with its change, and apply only the ones I approve. Commit after each batch.

## Second opinion

Use this in the *other* app from the one that did the work, once you use two apps:

> Second opinion. Read what changed today (`git log --since=midnight --stat`) and the notes it touched. Tell me what's wrong, missing or overstated first, then what's good. Don't change those notes. Put your review in your _proposals folder and commit it.

## Correct it

> That's wrong: [what it did]. What I want instead: [what you want]. Log this as a correction.

## Weekly review

> Weekly review. Run `powershell -NoProfile -ExecutionPolicy Bypass -File _system/Show-Usage.ps1`, then fill a new note from Templates/Weekly Review.md. Go through Open Loops.md and _system/Corrections.md with me.
