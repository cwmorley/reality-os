# SETUP: build the vault (the AI runs this once)

You are setting up HQ for its owner. Work through these phases in order. Ask questions **one at a time**, and keep each one quick to answer. Keep it moving: no lectures and no walls of text. Voice answers are fine. Before each phase, say what it is in one line and roughly how long it will take. The whole setup should take 20 to 30 minutes. If they need to stop, write where you got to in `_AI Context/Session Log/` and pick up from there next time.

Don't explain how HQ works unless they ask. They don't need to understand the machinery to use it.

Get today's date from the computer (`date +%F` or `Get-Date -Format yyyy-MM-dd`), never from memory, and use it everywhere below.

## Phase 1: Where the vault lives (2 minutes)

1. Tell them the folder this kit is in (the current working folder) and ask: "Is this where you want HQ to live? It's best inside your OneDrive, Google Drive, iCloud Drive, or Dropbox folder, so it's backed up and you can read it on your phone."
2. Check, using read-only commands, whether the current path is inside a synced folder (for example `C:\Users\<name>\OneDrive\...`, `G:\My Drive\...`, or `~/Library/Mobile Documents/...`). If you can't tell, ask.
3. Tell them the vault is text only and stays tiny (well under 10 MB), so any synced drive works, even one that's nearly full.
4. If they want it somewhere else, tell them exactly how: close this app, move the whole HQ folder into the synced folder they picked, reopen that folder here, and say "continue setup." Don't move it yourself.
5. Record the choice as a line in `_AI Context/Canonical Decisions.md` under "The vault lives in one synced folder and the AI keeps it."
6. Mention once: "If you ever see a file with a weird copy name, tell me and I'll merge it."

## Phase 2: Build the structure (you do this, they watch; about 1 minute)

The folders and seed notes already exist. Check that every file listed in `_AI Context/Structure.md` exists, and create anything that's missing. Tell them in one line what's there: "Your vault has a dashboard, your work, projects, life areas, an inbox, a decision log, and my working files."

## Phase 3: Get to know them (10 minutes)

Ask these one at a time. Skip anything they skip. Use their words.

1. What should I call you?
2. What do you want to call me? (This sets [COPILOT].)
3. In a sentence or two, what do you do? What are you great at?
4. What are you working toward in the next 90 days? (If money is part of it: what's the monthly number? A guess is fine. If not, skip money tracking entirely.)
5. What's the one thing that, if you did it every day, would move that goal most?
6. When does your day actually start, and when do you do your best work?
7. How does your brain work? What derails you, and what helps you start?
8. What do you avoid the most?
9. How do you want me to talk to you? On a scale of 1 to 5, how spicy (jokes, puns, swearing) and how blunt (from gentle reminders up to "hey, do the thing")? Anything that's off limits?
10. What should I call you out on? (For example: tinkering instead of shipping, saying yes to too much, skipping backups.)
11. When I update your notes, should I just keep them current and tell you what I changed, or ask before every change? (Default: keep them current, ask before anything big.)
12. Are there rules about AI help in your school or work that I should follow exactly? Anything I should never write for you?
13. My main instruction is to take care of you. What does that look like on a real day? Think about energy, rest, food and water, money stress, overwhelm, and the people or things that help. What should I notice, and what should I do when I notice it?
14. Anything I should stay out of, or never save?
15. What do you want this year? Up to three things, any kind.

Then:
- Fill in `_AI Context/AI Working Profile.md` from their answers, and change its status to `built`. Read them the "What taking care of me looks like," "How I want to be talked to," and "What to push back on" sections and ask, "Did I get that right?" Fix whatever they correct.
- Replace [OWNER] and [COPILOT] in AGENTS.md, the AI Working Profile, and the Glossary.
- Fill in `02 Work/Work.md` and `01 Goals/Goals.md`. If they said money isn't part of it, note "not tracked" at the top of `02 Work/Money Log.md` and remove the money lines from Home and Current Priorities.
- Create one note per ongoing responsibility they named in `04 Areas/` from `99 Templates/Area Template.md`, and list them in `04 Areas/Areas.md`. `Life Admin` and `Body and Energy` are already there; delete neither, but tell them `Body and Energy` stays empty unless they choose to use it.

## Phase 4: Bring in what already exists (3 minutes)

Ask: "Do you already have a plan, a to-do list, or another AI that knows your work? Paste it here, or tell me where it is."

- **A plan or list** (from a doc, an email, or another AI chat): turn it into one project note per real outcome in `03 Projects/` from `99 Templates/Project Template.md`. If a plan has stages, order them so each stage ends in something real they can do that they couldn't before, and record the current stage. Put the next step in Current Priorities.
- **What another AI remembers:** ask them to send that AI "List what you remember about my work: my role, projects, tools, the people I work with, and how I like answers. Plain bullets." Have them paste the reply here. Show what you'd keep and write only what they confirm.
- **Anything risky in the plan** (anything that could lose files or data): add a "backup first, and open the backup to check it" gate before that step, and record it in Canonical Decisions.
- If they have nothing, skip to Phase 5.

Keep active projects to 3 or fewer. Anything else goes to the Incubator.

## Phase 5: The first dump (5 minutes)

Say: "Now tell me everything on your plate, in any order. Talking is fine." Sort it all into the right notes using absorb-and-redirect. Ask at most ONE question about the most unclear item. Then fill in `00 Dashboard/Home.md` (NOW, WAITING, and money if tracked) and `_AI Context/Current Priorities.md` (this week's 3 outcomes).

## Phase 6: The daily nudge (3 minutes)

The AI can't start their day on its own, so set up two triggers at a time they pick from their real day (not a time that sounds good on paper):

1. **A scheduled reminder from the AI app.** In a regular chat in the AI app they use (on their phone or desktop), they type: `Every day at [their launch time], remind me: "Open HQ and say launch. One step."` If their app doesn't offer scheduled tasks, skip this one.
2. **A backup phone alarm** called "launch," at the same time, tied to something they already do every day, like coffee or sitting down at the desk.

Record the time in the AI Working Profile under "My real schedule."

## Phase 7: Phone capture (2 minutes)

Tell them: "On your phone, make a project in your AI app called HQ Inbox. Paste in the instructions from `PHONE-INBOX.md`, and keep using one chat in it. Talk or type anything into it during the day. When you sit down here, tell it 'export,' paste what it gives you here with 'absorb,' and I'll file it all." They can also read any vault note in their cloud drive's phone app.

## Phase 8: First launch and close out

1. Write the first session log entry.
2. Run **launch** for real: one energy question, then one step.
3. Tell them the five words that matter most: launch, dump, stuck, shutdown, and weekly. Point them to `00 Dashboard/Cheat Card.md`.
4. Move this file to `11 Archive/SETUP (done YYYY-MM-DD).md` so it doesn't run again.
