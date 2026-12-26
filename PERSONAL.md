# Reality OS for one person

**What will your next conversation need to know?** You might have a decision, a reason to doubt one part of it and an idea you want to try tomorrow. You can keep all three in view without settling anything today.

## One morning, two conversations

Imagine you’re organizing a print run. Open [the HQ download](https://github.com/cwmorley/reality-os/raw/main/kit/HQ-vault-kit.zip) in a new folder and try **HQ/Handoff.html** alongside this example. The answers in the example are scripted. The assistant workflows below rely on your chosen app following the instructions.

At 10:00 you’re interrupted. Say **Log it for the print run.** Here’s a possible entry under **Log** in that project.

```md
### 2026-09-04 10:00 · Owner checkpoint
- Still holds: Monday deadline, approved Sep 2 in Decisions.md, Print run.
- In flight: Could we do Thursday? Asked at 09:40 in Plan.md. No approval.
- Depends on: The draft total in Estimate.md assumes delivery is included.
- Next: Check the printer’s quote for delivery terms.
```

Use as few lines as you need. Record where a claim came from and when you learned it, if known. The time in the heading tells you when the entry was made. HQ follows your edit setting. The starter previews the entry and waits for approval. A saved checkpoint you directly requested or chose as your starting point is marked **Owner checkpoint**. A routine log entry alone won’t move that starting point. Saving the checkpoint leaves the decision unchanged.

At 10:24 the printer says delivery costs extra. At 11:00 you open a different chat.

| Ask | With the reply available | With only the 10:00 checkpoint |
|---|---|---|
| **Catch me up on the print run.** | The 10:24 quote excludes delivery. Monday still stands. Thursday awaits approval. Check the estimate. | At 10:00 Monday was recorded as approved and Thursday was open. The original notes and later messages are unavailable. Check the quote. |
| **What does this change?** | The estimate depends on delivery being included. Get the price before sharing a total. The deadline has its own source. | The checkpoint says the total assumes delivery is included. Check the original before relying on it. |

Both answers stay in chat. Ask for the source behind each link. If the total also feeds a proposal, check that proposal only when there’s evidence of the connection. A reference to the same printer alone tells you very little.

At **shutdown** in HQ or **Wrap up** in the starter, reconcile anything you learned after 10:00. If you want to keep it, add a short dated update such as “Changed since 10:00 • Quote, 10:24 • Delivery costs extra. Recheck the estimate.” Preserve the original entry. If the conversation went off the record, leave that part out even after recording resumes.

## What travels between chats?

| Where the information lives | How to use it |
|---|---|
| The current conversation | Think aloud. Asking “What if we moved it?” opens a question. A new session may never see it. |
| The project Log | Keep a working observation or a question with its source. Record changes of mind without rewriting what you knew earlier. |
| Decisions and experiments | Keep the evidence behind a choice, the conditions that ruled out an alternative and what could justify a retest. |
| Your profile and standing rules | Keep enduring preferences you explicitly choose. Correcting one delivery charge says nothing about future projects. |

These are ways to use your existing notes. There’s no background reader pulling in the rest of your chats. If two assistants worked at once, ask which source supports each update and where the record ends. Two summaries of the same reply still give you one source.

**Want an independent view?** Open a fresh chat outside the vault with earlier context disabled. Share only the cleared original evidence and ask what the reviewer would check first. Get that answer before showing another opinion. If the reviewer already saw it, treat the answer as a critique.

**Want to revisit a failed idea?** Leave a condition such as “Revisit local pickup when the printer offers Saturday hours.” If those hours change, check whether the collection window works. The earlier result still describes the conditions you tested.

## Try it without connecting your vault

**Handoff** also works as a blank checkpoint editor. Choose **Make your own** and review the Markdown. Copy it manually only where appropriate. It reads no notes and saves no drafts. Reloading clears your work. The browser and clipboard have their own privacy settings.

**Note Finder** lets you check the example against individual lines.

1. [Download HQ](https://github.com/cwmorley/reality-os/raw/main/kit/HQ-vault-kit.zip), unzip it into a new folder and open `HQ/Note-Finder.html` in a browser. You can use the page separately from either kit.
2. Choose **Try an example**, search for **deadline** and pin both lines. Check the source numbers against the results. The example also has one private note that should be skipped.
3. Select the text only if you want to copy it. Ask your assistant, “Which date was approved? Cite the line. What still needs a decision?” Check the answer. **Clear all** drops the current selection and pins.

With your own files, choose a few appropriate Markdown or text notes. The page reads a snapshot of those files in memory. Reselect to refresh. Selection replaces all prior pins. The page never saves, sends, edits or calls a model. File names are omitted from the assembled excerpts. Review the text yourself because pattern matching can miss private details. A sync provider can fetch a cloud-only file when you open it.

## What to say in the assistant

| Your request | What to expect |
|---|---|
| “Pin the Deadline section of Plan.md.” | The assistant reopens the section when needed in this chat. **Show pins**, **unpin Plan.md** or **remember this pin** manage the list. Saving a reference requires approval. |
| “Look up the deadline. Show sources.” | A read-only answer with the original note and heading or line. Gaps and disagreements stay visible. |
| “Lookups off.” | Use the startup set and pins only. **Lookups on** allows additional retrieval again. |
| “Notes off.” | Stop further vault reads and writes. **Notes on** resumes them. Information already in context may still be present. |
| “Off the record.” | Continue with permitted sources, without new notes, logs, actions or later recaps from this part. **Back on record** starts fresh from then on. |
| “Review changes.” | A draft in chat listing evidence, proposed destinations and unanswered questions. Pick exactly what to keep. |
| “Undo the deadline edit.” | Compare with the earlier version. Check for other people's later changes. Approve a targeted reversal only if it is still right. |

The switches last for this conversation. Notes and recording can be off at the same time. Turning one on leaves the other unchanged. A file assistant may already have read instructions before you speak. To work without vault context, begin a new chat with the folder disconnected. Off the record is a request about the assistant's behavior. It cannot disable provider history, backups, sync, logging by the host app or workplace retention.

For a handoff, try “What changed, who approved it and what's my first step next workday? Link me to the source.” Use **shutdown** in HQ or **Wrap up** in the starter to close the session. An unapproved proposal stays out of the decision record. A verified action and a plan to take that action are different facts.

## Which layer does what?

| Personal capability | Reality OS today | Where the app matters |
|---|---|---|
| Chat and notes | Your chosen assistant reads permitted notes and follows the shared instructions. | Synthesis supplies its own chat and note controls. |
| Pins | Session references, approved saved references and whole-line pins in Note Finder. | Automatic prompt assembly and cached digests require a runtime. |
| Lookups and freshness | File citations, source rereads and a refresh by reselecting files. Note Finder searches literal words. | Index freshness checks, background work and model-driven lookup tools belong to the app. |
| Models and live stats | Use the controls your host already offers. The Finder displays character counts only. | Device selection, local model loading and live power or memory readings need the desktop runtime. |
| Review and recovery | Ask for a review in chat. Recover from an available prior copy or a Git commit. | Automatic Scribe processing, enforceable access controls and organization-wide audit are outside this kit. |

An assistant that runs locally and a hosted assistant can use the same note format. Where the prompt runs determines who processes it. Before changing tools, check the destination and how it handles your files. For a hosted assistant, start with the smallest useful excerpt. A character count alone says nothing about actual billed tokens or savings.

## Updating a folder you already use

**Keep the old folder intact.** Download into a different location. Pause other writers, make a separate copy of your current vault and open a few notes in the copy to verify it. Test there first. No installer rerun is needed. Handoff and Note Finder can stay together outside your vault.

1. Compare your own `AGENTS.md` with [HQ](./kit/HQ/AGENTS.md) or the [Windows starter](./starter/vault/AGENTS.md). Ask the assistant to show a proposed merge in chat. Keep names, boundaries, saved pins, standing rules and all personal answers. Keep the stricter limit where two rules disagree.
2. Bring in **Personal controls**, **Project handoffs** and the changes to startup, corrections, source checks and conflicts. Keep only one set of controls. For the starter preserve the five starter rules, the mapped paths in `_system/vault.json` and the original file names. Stop if a mapping is unclear.
3. Compare HQ's Cheat Card, Workflows and PHONE-INBOX, or the starter's mapped prompts note. Update the relevant instructions and project, decision and review templates. In the starter, merge the guidance above `## Entries` in `_system/Corrections.md` and keep all existing entries. For an existing project, use its existing Log. Preview adding a Log if it lacks one. Keep the existing profile, money records, history, decisions, projects and owner-written text. Never run setup over a working vault.
4. Review the exact changes, then approve just the ones you want. Run the [personal workflow probes](./VALIDATION.md#personal-workflow-probes) with fictional data before applying the same reviewed changes to your working folder. In the starter also run the existing vault check. Repeat the comparison to check for duplicate sections.
5. To roll back, compare the affected files with the verified copy or earlier commit. Restore only the changed passages after checking for newer work. Leave other edits intact. Keep the backup until you have completed a normal workday.

[HQ guide](./kit/README.md) · [Windows starter](./starter/README.md) · [What has been tested](./VALIDATION.md)
