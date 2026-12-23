# Reality OS HQ

HQ is a vault an AI keeps for you: a folder of plain notes on your computer, in a folder your cloud drive already syncs. You talk to it in a few words (**launch**, **dump**, **stuck**, **shutdown**, **weekly**), and it helps you capture what you choose, keeps track of what's open, and hands you one next step at a time. You don't need Git, Obsidian, an installer, or to understand how it works.

## Get it

1. Download **[HQ-vault-kit.zip](https://github.com/cwmorley/reality-os/raw/main/kit/HQ-vault-kit.zip)**.
2. Unzip it into your OneDrive, Google Drive, iCloud Drive, or Dropbox folder.
3. Open the `HQ` folder in the ChatGPT desktop app (Codex) or the Claude desktop app (Code tab, Local).
4. Say: `read SETUP.md and build my vault`

The full walkthrough is in [`HQ/START-HERE.md`](./HQ/START-HERE.md), which is also inside the zip.

## Try it in a minute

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

Each release is a `vX.Y.Z` tag; the README links to the zip on main. Versions and changes are in [CHANGELOG.md](../CHANGELOG.md). Run `node kit/tests/note-finder.cjs` from the repository root after changing the offline page. The zip must match the `HQ/` folder. After changing anything in `HQ/`, rebuild it from the `kit` folder with `rm -f HQ-vault-kit.zip && zip -r -X HQ-vault-kit.zip HQ`. The `hq kit` check fails if they differ.
