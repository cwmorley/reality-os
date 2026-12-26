# Reality OS starter (Windows)

> **Looking for the simple path?** [HQ](../kit/README.md) is one zip, works with whichever AI app you already use, and needs no installer. This starter is the advanced option: Git history and two AIs on one vault.

A starter vault for one person on Windows: a folder of plain Markdown notes that Claude and ChatGPT both work in, under the same five rules. Obsidian is how you read it. Git keeps committed versions of your notes. Scheduled snapshots can also copy them to your private GitHub repository. Git can't undo things that leave your computer, such as a sent email, which is why rule 4 has the AI ask every time.

What it's designed to do (these are what it's being tested on; see rows S1 to S7, and A1 and A2 for adopting, in [VALIDATION.md](../VALIDATION.md)):

- Both apps use the same startup notes when your privacy and review settings allow it.
- Neither app changes your notes without showing you the change first, apart from four small logging edits listed in rule 2.
- When you specify a preference for future work, you can approve a rule in your own wording for both apps.
- Drafts you'll send as yourself come out in your voice, learned from your own writing.

This is a starting point, not the full Reality OS protocol in the rest of this repository. It keeps four habits from it (read before writing, show before changing, label what's known, keep a trail) and leaves the multi-agent machinery out.

## Try the personal workflows

Start with **Log it for [project]**. Review the entry before it goes in the project Log. **Catch me up** and **What does this change?** are read-only. [Try a handoff offline](../kit/README.md#try-it-in-five-minutes) before installing.

Use **pin**, **look up**, **show sources** and **review changes** in either app. Say **notes off** to pause vault access or **off the record** to pause capture. The assistant must follow these instructions for them to work. Your app's own history and any backup operate separately. See the [comparison and update guide](../PERSONAL.md) for examples and the optional offline Note Finder.

## What you need

- Windows 10 or 11, and permission to install software.
- A paid Claude plan (Pro or higher) for the Code tab in the Claude desktop app.
- A ChatGPT account. As of November 2026, OpenAI says every ChatGPT plan includes Codex, the part of the ChatGPT app that works on folders on your computer; how much you can use it depends on the plan.
- Optional: a free GitHub account, for the cloud backup.
- About an hour and a quarter.

If you're on a work computer, check that you're allowed to put work notes into these apps (and into GitHub, for the backup) before you start.

## The first hour

### 1. Run the installer (about 10 minutes)

Open PowerShell (Start menu, type PowerShell) and paste this one line:

```powershell
irm https://raw.githubusercontent.com/cwmorley/reality-os/main/starter/install.ps1 | iex
```

It does five things:

1. Installs Git, Obsidian, the Claude desktop app and the ChatGPT desktop app, skipping any you already have.
2. Downloads the kit to `C:\Users\<you>\RealityOS-kit`.
3. Makes your vault at `C:\Users\<you>\Vault`, outside OneDrive.
4. Turns on the hourly backup.
5. Adds the vault to Obsidian.

Windows may ask once or twice whether to let an installer make changes; say yes. If Git hasn't been told your name and email yet, it asks once, and they stay on your computer.

The installer ends with a checklist. Every line should say PASS, apart from two expected WARN lines: setup isn't finished yet, and the backup hasn't run yet. You can [read the installer](./install.ps1) before running it. Running it again is safe, because it never overwrites your vault.

Then open the Claude app and the ChatGPT app once each and sign in.

Prefer to do it by hand? See [Installing by hand](#installing-by-hand).

### 2. Set it up with Claude (about 30 to 40 minutes)

1. In the Claude desktop app, click the **Code** tab.
2. In the environment selector, choose **Local** (your computer, not the cloud). Then choose **Open folder…** and pick `C:\Users\<you>\Vault`. If Claude asks whether you trust this folder, say yes; the vault's settings only take effect once you do.
3. Leave the permission mode on its default, **Manual**, which asks before every edit. The vault already lets Claude run Git and its check scripts without asking, so the prompts you see are about your notes. Even the small logging edits show a prompt; approve them.
4. Type: `Read _system/SETUP.md and follow it.`

Claude asks nine short questions about your work, one at a time. First it offers a head start: if another AI already knows things about your work, or you keep work files in folders, Claude can use those to fill in some answers for you to confirm. Each answer becomes a change that Claude shows you in an approval prompt. Approving it there is all you need to do.

### 3. Open it in Obsidian

Open Obsidian. Your vault is already there, and `Home.md` is the front page. To insert templates from inside Obsidian, turn on the Templates core plugin in Settings.

### 4. Check that ChatGPT shares the same memory (about 10 minutes)

1. In the ChatGPT desktop app, open the vault folder (Ctrl+O).
2. Choose **Ask for approval** below the message box.
3. Paste: `Read AGENTS.md. In five bullets, tell me what you know about me and my work. Then suggest one improvement to my top project.`

If it describes your work correctly, both apps are reading the same memory. ChatGPT should show proposed changes and wait for approval outside the exceptions in rule 2. Its sandbox treats the `.git` folder as read-only by default, so expect it to ask permission each time it commits. If it can't commit, inspect the pending changes and check whether a scheduled snapshot has actually saved them.

### 5. Do one real task

Ask either app for one thing you actually need today. When you reach a stopping point, try **Log it for [project]**. Check the proposed entry in the project's Log. Here's a fictional example.

> May 8, 10:15 · The signed May 6 schedule approves Monday. In the 09:40 call the printer offered Thursday. Ask when the offer expires.

Approving that entry saves the work so far. Monday still stands.

If the app gets a fact wrong, correct it in context. If you want a preference to apply in future sessions, ask to log it as a correction. You choose the wording of any standing rule.

## Starting a session

Both apps follow the vault's rules only in sessions started *from the vault folder*:

- **Claude:** in the Code tab, choose the vault folder when you start a session; it's in the recent-folders list after the first time. A regular Claude chat, or Cowork, doesn't read the vault.
- **ChatGPT:** keep the vault open as a project in the sidebar (Ctrl+O once), and start new chats inside it. A plain ChatGPT chat doesn't read the vault.

The **Start my day** prompt also tells the app to read `AGENTS.md`, so a session started from the vault always has the rules.

## Every day after that

The prompts are in `Prompts.md` in your vault. These do most of the work:

- **Start my day:** the AI reads your open loops and yesterday's notes and tells you the one thing to do first.
- **Catch me up** asks what changed since the last agreed checkpoint, where the record stops and what to do next. It stays in chat.
- **What does this change?** checks which work depended on a claim you've just corrected. Review the evidence in chat before deciding what to update.
- **Wrap up:** the AI logs what changed, carries unfinished work into `Open Loops.md`, and commits.
- **Learn my voice:** do this the first time you want something drafted as you. You paste 3 to 5 things you wrote yourself, and both apps then draft in your voice from `Voice.md`. When you rewrite one of their drafts, they offer to update it.
- **Second opinion** lets one app critique the other's work. For an independent opinion, the prompts explain how to start without sharing the earlier conclusion.
- **Weekly review:** once a week.

## Back it up to the cloud (do this in your first week)

Your vault already saves itself every hour on your computer. A scheduled task commits anything left unsaved, including edits you make yourself in Obsidian, as `auto: snapshot`. To also keep a copy in the cloud, so it survives a dead laptop:

1. On github.com, create a new **private**, empty repository, for example `my-vault`. Don't add a README.
2. In PowerShell, paste this, with your repository's address:

   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File "$HOME\Vault\_system\Enable-Backup.ps1" -Remote https://github.com/<you>/my-vault.git
   ```

   A GitHub sign-in opens in your browser this once. After that, the hourly backup also pushes to GitHub without asking.

**Why GitHub and not OneDrive:** the vault's history lives in a hidden `.git` folder, and sync apps like OneDrive can corrupt it mid-sync. GitHub stores that history properly.

The backup checks for some password and API key patterns. It can miss secrets. If it finds one in a note, it stops, and `Test-Vault.ps1` tells you which note. Keep keys in the app or service they belong to, never in notes. To turn the backup off, run `Enable-Backup.ps1 -Disable`.

## Already have a vault? (alpha)

If you already keep notes in Obsidian, whether handwritten or AI-made, Reality OS can be added to that vault instead of a new one. It doesn't move, rename or rewrite your notes, and it learns your format rather than imposing its own. Run the installer with the folder set first:

```powershell
$env:REALITYOS_ADOPT = "C:\Users\<you>\Documents\My Vault"; irm https://raw.githubusercontent.com/cwmorley/reality-os/main/starter/install.ps1 | iex
```

Or, with the kit already downloaded: `powershell -NoProfile -ExecutionPolicy Bypass -File "$HOME\RealityOS-kit\starter\tools\Adopt-Vault.ps1" -Path "<your vault>"`.

What it does:

1. Stops before changing anything if a note contains something that looks like a password or API key.
2. Saves a snapshot commit, `adopt: before Reality OS`, so all of it can be undone. If the vault has no Git yet and lives in OneDrive, Git's history is kept outside OneDrive.
3. Adds only the Reality OS files that are missing. If you already have an `AGENTS.md`, `CLAUDE.md` or `.claude/settings.json`, yours are left alone, and the Reality OS version goes into `_proposals/claude/` to merge with you.
4. Then, in the Code tab, type `Read _system/ADOPT.md and follow it.` Claude surveys how your vault is organized, reading only frontmatter and the first lines of a sample of notes and asking before it looks in personal folders. It agrees with you which of your notes are the front page, inbox, open loops and about-me, and writes your note format into the rules as your house style. New notes follow that style. Old notes change only if you ask, with the **Tidy a folder** prompt, a batch at a time.

This is alpha: it's tested by CI on sample vaults, not yet on a real one.

## What's in your vault

| Note or folder | What it's for |
|---|---|
| `Home.md` | Front page: active projects and this week |
| `Inbox.md` | Anything you want captured, unsorted |
| `Open Loops.md` | Everything unfinished, waiting or promised |
| `Daily/` | One note per day, with a log of what changed |
| `Projects/`, `Decisions/`, `Meetings/`, `People/`, `Notes/` | Your work, sorted |
| `About.md` | Who you are at work, your goals, your tools |
| `Voice.md` | How you write, so drafts sound like you |
| `AGENTS.md` | The rules both apps follow, and your standing rules |
| `Prompts.md` | The prompts you copy into either app |
| `_system/` | Setup, the corrections process, and the check and backup scripts |
| `_proposals/` | Each app's drafts and reviews, outside your notes |

## Installing by hand

1. Install the Claude desktop app (claude.com/download), the ChatGPT desktop app (Microsoft Store) and Obsidian (obsidian.md).
2. In PowerShell, run `winget install --id Git.Git -e --source winget --accept-source-agreements --accept-package-agreements`, then close PowerShell. If the Claude or ChatGPT app was open, restart it so it finds Git.
3. In a new PowerShell window:

   ```powershell
   git clone https://github.com/cwmorley/reality-os "$HOME\RealityOS-kit"
   powershell -NoProfile -ExecutionPolicy Bypass -File "$HOME\RealityOS-kit\starter\tools\New-Vault.ps1"
   powershell -NoProfile -ExecutionPolicy Bypass -File "$HOME\Vault\_system\Enable-Backup.ps1"
   ```

4. In Obsidian, choose **Open folder as vault** and pick `C:\Users\<you>\Vault`. Then carry on from step 2 of the first hour.

## If something goes wrong

- **Check the vault:** run `powershell -NoProfile -ExecutionPolicy Bypass -File "$HOME\Vault\_system\Test-Vault.ps1"`. Each FAIL line says what to do.
- **Undo a change.** Ask the assistant to locate the specific edit, compare it with the current file, show what it would reverse and wait for approval. A later commit might belong to another app or the backup.
- **"Running scripts is disabled on this system":** run the script with `powershell -NoProfile -ExecutionPolicy Bypass -File ...`, as shown above. That applies to that one command only; your system setting doesn't change.
- **The Code tab asks for Git:** install Git (step 2 of Installing by hand) and restart the Claude app.
- **ChatGPT can't commit:** the hourly backup saves its changes anyway, or Claude commits them at **Wrap up**. If Test-Vault reports *dubious ownership*, run the `safe.directory` command it prints.
- **The cloud backup stopped:** if Test-Vault says the last push didn't go through, run `git -C "$HOME\Vault" push` once. If GitHub wants you to sign in again, a browser window opens.

## How you'll know it's working

- You used it on at least 10 of your first 14 days. `_system\Show-Usage.ps1` counts this from the Git history and leaves out the automatic backups.
- At day 7 and day 14, you can name two things it did that you'd otherwise have done by hand, or not at all.

If either fails, the fix is simpler onboarding, not more features.

## Not in this version

- No extra write gate beyond each app's own approval prompt. Git is the undo.
- No API keys. Both apps run on their own subscriptions, and nothing in the kit calls an API.
- No syncing between two computers or into a phone app. The GitHub backup is a one-way copy.
- No personal-life templates.
