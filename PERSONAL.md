# Reality OS for one person

A printer asks which deadline to use. One note records approval for Monday. A newer note suggests Thursday. What would you tell the printer?

**Monday is the last approved date.** Thursday is an open question. Keep both notes, show the evidence and confirm the change before updating the plan. That is the standard for an answer here.

## Try it without connecting your vault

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

**Keep the old folder intact.** Download into a different location. Pause other writers, make a separate copy of your current vault and open a few notes in the copy to verify it. Test there first. No installer rerun is needed. The Note Finder page can stay outside your vault.

1. Compare your own `AGENTS.md` with [HQ](./kit/HQ/AGENTS.md) or the [Windows starter](./starter/vault/AGENTS.md). Ask the assistant to show a proposed merge in chat. Keep names, boundaries, saved pins, standing rules and all personal answers. Keep the stricter limit where two rules disagree.
2. Bring in **Personal controls** and the changes to startup, corrections, source checks and conflicts. Keep only one set of controls. For the starter preserve the five starter rules, the mapped paths in `_system/vault.json` and the original file names. Stop if a mapping is unclear.
3. Compare HQ's Cheat Card, Workflows and PHONE-INBOX, or the starter's mapped prompts note. Update just the relevant instructions and decision template. Keep the existing profile, money records, history, decisions, projects and owner-written text. Never run setup over a working vault.
4. Review the exact changes, then approve just the ones you want. Run the [personal workflow probes](./VALIDATION.md#personal-workflow-probes) with fictional data before applying the same reviewed changes to your working folder. In the starter also run the existing vault check. Repeat the comparison to check for duplicate sections.
5. To roll back, compare the affected files with the verified copy or earlier commit. Restore only the changed passages after checking for newer work. Leave other edits intact. Keep the backup until you have completed a normal workday.

[HQ guide](./kit/README.md) · [Windows starter](./starter/README.md) · [What has been tested](./VALIDATION.md)
