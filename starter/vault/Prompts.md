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

## Pick up a project

Use these at a turning point. You can leave a question open.

> Log it for [project]. Show me a dated checkpoint for the Log in the existing project note. What still holds? What did we learn, when, and from which source? What's in flight? Include only what will help me pick up the work. Show me the exact entry and where it goes. Wait for my approval before saving it anywhere.

> Catch me up on [project]. Since our last agreed checkpoint, what changed, what still holds and what's unresolved? Cite the evidence. Say where the record stops, including if there's no agreed checkpoint. Give me one next step. Answer in chat only.

> What does this change? [State the new evidence or correction.] Trace only the work that explicitly relied on the old claim. Show what needs rechecking, what still stands and where the evidence runs out. Answer in chat only.

Suppose Monday is approved and a draft announcement relies on a Thursday slot the printer just withdrew. Check that draft. Leave Monday's approval intact. If another Thursday slot opens, check availability and approval separately.

## Start my day

> Start of day. Read AGENTS.md, Home.md, Open Loops.md, the newest Daily note and `git log -10 --oneline`. Create today's Daily note from Templates/Daily.md. Then tell me in under 10 lines: what's open, what's due or overdue, and the one thing you'd do first and why.

## Capture

> Inbox: [whatever is on your mind]

Then later:

> Sort my Inbox. Move each item to the note it belongs in, following AGENTS.md, then commit.

## Wrap up

> Wrap up. Check today's work against the project Log and confirmed decisions. Show me any gaps, changed assumptions and proposed edits. Follow rule 2 for approvals. Keep a short trail in today's Daily note, reconcile unfinished work with Open Loops.md and update the project's Next step without duplicating entries. Verify each edit before committing. Leave me one next step for the next workday.

## Learn my voice

> Learn my voice. I'll paste 3 to 5 things I wrote myself, without AI: emails, messages or posts. Ask me for them one at a time. Then fill in Voice.md from them: how I write, words and phrases I use, things I never do, and how my tone changes by audience. Show me the result before you save it. Don't save the samples themselves.

## Tidy a folder

> Tidy [folder] to my house style. Change only frontmatter and headings, never the body text. Show me up to 10 notes at a time, each with its change, and apply only the ones I approve. Commit after each batch.

## Second opinion

For an independent first opinion, start a fresh chat outside the vault with prior context disabled. Share only the question and evidence you have cleared for that app. Keep the earlier conclusion out until you have the first answer.

> From this evidence alone, what would you check first and why? What would change your mind? Tell me if you've already seen another answer. Keep this in chat.

For a critique of work already done, use the other app in the vault. This review sees the prior work.

> Second opinion. Review [specific change] against [source]. Tell me what's wrong, missing or overstated first, then what's good. Keep the review in chat and leave the notes untouched.

## Correct it

> Correct this one fact in [project]. [Old claim] changed to [new claim] on [date, if known]. Here's the source. Show me what depends on it and preview the edit. Wait for my approval.

> For future work, I want you to [preference]. Log this as a correction and show me the proposed rule for review.

## Weekly review

> Weekly review. Run `powershell -NoProfile -ExecutionPolicy Bypass -File _system/Show-Usage.ps1`, then fill a new note from Templates/Weekly Review.md. Go through Open Loops.md and _system/Corrections.md with me.
