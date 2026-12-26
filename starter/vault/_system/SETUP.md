# Setup (for the AI to follow)

You are setting up this vault with its owner. It takes about 30 to 40 minutes. Follow these steps in order. Use plain language: the owner has not used a setup like this before. Get approval as AGENTS.md rule 2 says. Use reviewed setup commands from the vault folder. Check Personal controls before writing anything. Before the interview, explain app retention and any configured remote backup. Ask for categories to exclude, never examples containing sensitive data.

## 0. Check the vault

Run:

```
powershell -NoProfile -ExecutionPolicy Bypass -File _system/Test-Vault.ps1
```

A WARN saying setup isn't finished is expected; ignore it. If any line says FAIL, stop: tell the owner exactly which check failed and what the script says to do. Do not work around it.

Run `date +%F` (or `Get-Date -Format yyyy-MM-dd`) and use that date everywhere below.

## 1. Say what's about to happen

In three or four lines: you'll ask nine short questions, one at a time. Each answer becomes a few lines in a note, and they'll see and approve each change before it's written. Every change is saved in Git, so any of it can be undone.

## 1b. Offer a head start (optional)

Ask: "Want a head start? If you've used ChatGPT or another AI, it may already know things about your work. And if you keep work files in folders, I can look at the folder and file names (not what's inside) to suggest projects. Both are optional, and nothing is saved until you approve it."

- **What another AI remembers.** Ask them to open that AI and send it: "List what you remember about my work: my role, projects, tools, the people I work with, and how I like answers. Plain bullets, nothing about health, relationships or money." Have them paste the reply into this chat, not into a file. Don't save it as it is. In step 2, for each question, show what you already have from it and ask them to confirm or fix it instead of asking from scratch. Write only what they confirm.
- **Work folders.** Ask them to name up to three folders. List names only, two levels deep, and only after they approve the command. Suggest projects from what you see. Open a file only if they ask you to. Never copy files into the vault; link to them by path in the project note instead.
- If they say no, or nothing useful turns up, go straight to step 2.

## 2. Ask the questions, one at a time

After each question's changes, commit them with `claude: setup - <short name>` (for example `claude: setup - projects`), or `chatgpt:` if you are ChatGPT.

| # | Ask | Write to |
|---|---|---|
| 1 | What should I call you, and what's your work, in two lines? | `About.md` under Me. In the same edit, delete the line `(fill in during setup)`. |
| 2 | What are you working toward in the next 90 days? | `About.md` under Goals |
| 3 | What are your top three active projects? For each: what does done look like, and what's the next step? | One note per project, `Projects/<Project name>.md`, from `Templates/Project.md`. After the third, add all three to `Home.md` under Active projects in one edit, as links only (`- [[Project name]]`), and delete the `_Added during setup._` line. |
| 4 | Which tools and accounts do you use for work, and which of them may I touch? | `About.md` under Tools and accounts |
| 5 | How should I talk to you: length, tone, what annoys you? And on a scale of 1 to 5, how much humor, and how blunt should I be when you're stalling? | `AGENTS.md` under How to work with me, in their words |
| 6 | What must never appear in anything that leaves this machine? | `AGENTS.md` under Never share, in their words |
| 7 | My main instruction is to take care of you. What does that look like on a real day: what should I notice, and what should I do when I notice it? (They can keep this about work.) | `AGENTS.md` under What taking care of me looks like, in their words |
| 8 | Who do you work with often? (Optional; work contacts only.) | One note per person, `People/<Name>.md`, from `Templates/Person.md` |
| 9 | What do you want done today, and what matters most this week? | Today's note in `Daily/` from `Templates/Daily.md`, with Today filled in and one Log line: `Setup with Claude: <the notes filled in>` (that line is the trail for all of setup). Anything unfinished goes in `Open Loops.md`; something promised to a named person goes under Promised to someone. In `Home.md`, replace the This week placeholder with one line from the answer and the Setup line with `Setup: done YYYY-MM-DD.` |

How to handle answers:

- If an answer is too vague to check later, ask one follow-up ("What would someone see on the day it's done?"), then write what you have.
- Never invent a date. If they didn't give one, write "no date".
- Keep this about work. Don't ask about health, relationships or money. If the owner mentions something personal, say once "I won't note that" and carry on. Don't write it down, and don't let it show up indirectly (no "left early", no dates built around it) in any note or commit message, unless they ask you to record it.
- When you fill a template, replace `{{date}}` with today's date and `{{title}}` with the note's name.

## 3. Check

1. Run `git status --short` and `git log -5 --oneline` and show both. If anything is uncommitted, identify its owner first. Stop on unrelated changes. Commit only your approved files.
2. Run `powershell -NoProfile -ExecutionPolicy Bypass -File _system/Test-Vault.ps1` again. Every line should say PASS. Show the owner the result.

## 4. Offer one correction

Offer once. "Would you like to correct a detail from today or suggest a preference for future work?" Follow `_system/Corrections.md` to keep a one-time edit separate from a proposed rule. They can also use **Correct it** in `Prompts.md` later.

## 5. Next steps for the owner

Tell them:

1. Open Obsidian. The vault is already listed if they used the installer; otherwise choose **Open folder as vault** and pick this folder. `Home.md` is the front page.
2. Open the ChatGPT desktop app, open this same folder (Ctrl+O), choose **Ask for approval**, and paste: "Read AGENTS.md. In five bullets, tell me what you know about me and my work. Then suggest one improvement to my top project." If ChatGPT describes their work correctly, both apps now share the same memory.
3. Tomorrow, start with **Start my day** in `Prompts.md`. Try **Log it** when a project changes and **Catch me up** when you return. End with **Wrap up**.
4. The first time they want something drafted as themselves, use **Learn my voice** in `Prompts.md`.
5. In the first week, connect the cloud backup (the README's "Back it up to the cloud").
