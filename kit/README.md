# Reality OS HQ

**Personal continuity for an AI-native life.** HQ is a folder of plain notes. It helps you leave work unfinished and pick it up again, even in another chat.

## Try it in five minutes

1. Download **[HQ-vault-kit.zip](https://github.com/cwmorley/reality-os/raw/main/kit/HQ-vault-kit.zip)** and unzip it into a new folder. Keep any existing HQ folder separate.
2. Open **HQ/Handoff.html** in a browser. Try **Log it**, **Catch me up** and **What does this change?** Switch the quote to **Only the 10:00 checkpoint**. What can the next person still say with confidence?
3. Choose **Make your own**. Fill in as little as one line and check the preview. Use **Select text** and your device’s Copy command if you want to keep it. The page never writes to a note.

The example uses prepared answers. No AI account, sync, Git or installation is needed. Drafts are temporary. Keep private information out and copy what you want before you close or reload the page.

## Set up the assistant

For a new vault, move the unzipped HQ folder into your chosen sync location, open it in ChatGPT desktop (Codex) or Claude desktop (Code tab, Local) and say `read SETUP.md and build my vault`. Allow about 30 minutes. See [START-HERE.md](./HQ/START-HERE.md) inside the zip. For an existing vault use the [update guide](../PERSONAL.md#updating-a-folder-you-already-use).

When you’re ready, try **Log it for [project]** while something is still unsettled. Say **Catch me up on [project]** in a new chat. Ask **What does this change?** when an assumption changes. Use **launch**, **dump**, **stuck**, **shutdown** and **weekly** for everyday routines.

## Check the sources

Open `HQ/Note-Finder.html` in a browser, choose **Try an example** and search for **deadline**. Pin both results. Thursday was proposed after Monday was approved. Which date would you give the printer?

In your assistant, try **Look up the current deadline and show sources** or **Review changes**. [Personal workflows](../PERSONAL.md) covers pins, privacy, undo and updating an existing folder. Note Finder works on selected text files without an AI service. Sharing the text is a separate choice.

## How it differs from the starter

| | HQ (this folder) | [Starter](../starter/) (advanced) |
|---|---|---|
| Install | Unzip one folder | PowerShell installer: Git, Obsidian, Claude, ChatGPT |
| AI apps | Whichever one you already use | Claude and ChatGPT together |
| Where it lives | A cloud-synced folder | `C:\Users\<you>\Vault`, outside OneDrive |
| Undo | Preserve originals and check provider version history | Git commits and scheduled snapshots if enabled |
| Changing notes | Keeps routine notes current, asks before big changes (you choose at setup) | Previews most edits, with four small exceptions |
| Built for | Getting started and staying started | Two AIs on one vault, rules from your corrections |

Start with HQ unless you already know you want Git and two AIs on one vault.

## Setting it up for someone else

Read [`FOR-SOMEONE-ELSE.md`](./FOR-SOMEONE-ELSE.md) first. It's short, and it's the part most likely to go wrong.

## What's been tested

One person, a friend of the maintainer, set up an earlier version of HQ on their own from one email, in ChatGPT, with no help, and reported that it's working for them. That's one self-reported friend, not a stranger and not a recorded run, so it's a start, not proof. [VALIDATION.md](../VALIDATION.md#hq-kit-probes) lists what's being tested next.

## Maintainers

The README links to the zip on main. Tagged releases use `vX.Y.Z`. Versions and changes are in [CHANGELOG.md](../CHANGELOG.md). Run `node kit/tests/handoff.cjs` and `node kit/tests/note-finder.cjs` from the repository root after changing the offline pages or handoff instructions. The zip must match the `HQ/` folder. After changing anything in `HQ/`, rebuild it from the `kit` folder with `rm -f HQ-vault-kit.zip && zip -r -X HQ-vault-kit.zip HQ`. The `hq kit` check fails if they differ.
