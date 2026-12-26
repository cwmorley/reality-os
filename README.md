# Reality OS

**Personal continuity for an AI-native life.**

At ten you saved an estimate. Twenty-four minutes later the printer told you delivery costs extra. At eleven you opened a different chat. How much of that morning do you have to explain again?

Reality OS gives you a folder of plain notes and shared instructions for your AI assistants. You choose when to leave a checkpoint, what stays private and which decisions change.

| Say this | What you get |
|---|---|
| **Log it.** | A short checkpoint in the project’s existing log, subject to your edit settings. An open question can stay open. |
| **Catch me up.** | What changed since the last agreed checkpoint, what still holds, where the record stops and one next step. |
| **What does this change?** | A check on the work that relied on a specific claim. Both questions leave your files untouched. |

## Start here

**Try it in five minutes.** [Download HQ-vault-kit.zip](https://github.com/cwmorley/reality-os/raw/main/kit/HQ-vault-kit.zip), unzip it into a new folder and open **HQ/Handoff.html** in a browser. Try the three requests with a fictional printer quote. Change what’s available when you return, then make a checkpoint of your own. The page works offline with prepared answers. No account or installation needed.

**Already using Reality OS?** Follow the [update guide](./PERSONAL.md#updating-a-folder-you-already-use) on a copy. Keep your current vault and personal settings.

**Set up HQ with one assistant (about 30 minutes).** Put the new HQ folder in your chosen sync location. Open it in the ChatGPT desktop app (Codex) or the Claude desktop app (Code tab). Say

```
read SETUP.md and build my vault
```

HQ can file routine updates with your permission. Your assistant and sync provider control their own data handling. See the **[HQ guide](./kit/README.md)**. Setting it up for someone else? Read **[this first](./kit/FOR-SOMEONE-ELSE.md)**.

**Want Git history and both AIs on one vault? Use the advanced starter (Windows, about 75 minutes).** Open PowerShell and paste:

```powershell
irm https://raw.githubusercontent.com/cwmorley/reality-os/main/starter/install.ps1 | iex
```

It installs Git, Obsidian, Claude and ChatGPT, then builds your vault. You'll need a paid Claude plan (Pro is enough) and a ChatGPT account. Then follow the **[starter guide](./starter/README.md)**.

**Already have an Obsidian vault? (alpha)** Reality OS can be added to it without moving, renaming or rewriting your notes:

```powershell
$env:REALITYOS_ADOPT = "C:\Users\<you>\Documents\My Vault"; irm https://raw.githubusercontent.com/cwmorley/reality-os/main/starter/install.ps1 | iex
```

See [Already have a vault?](./starter/README.md#already-have-a-vault-alpha) in the starter guide first.

**Stuck, or want to say how it's going?** [Open an issue](https://github.com/cwmorley/reality-os/issues/new/choose): there's one form for install problems and one for feedback. Nothing in your vault is ever sent here, so this is the only way we find out what works.

**What's been tried with real people:** one person, a friend of the maintainer, set up an earlier version of HQ alone from one email (self-reported, not a recorded run). Nobody has yet run the advanced starter end to end. [VALIDATION.md](./VALIDATION.md#hq-kit-probes) lists what's still being tested.

---

## The protocol behind it

The rest of this page explains how several independent AI systems can work over one shared set of notes safely.

Reality OS began as a personal operating system built in Markdown inside Obsidian. This repository documents the coordination architecture that emerged from that deployment: how independent AI products can coordinate around one shared file store while keeping context bounded, writes governed, inference labeled, and reconciliation durable.

The protocol is a pattern, not a packaged product; the starter above is one packaged application of it. The protocol doesn't require Obsidian specifically. It requires a shared filesystem for durable state, explicit governance contracts, and cooperating AI sessions that either access that state directly or pass bounded proposals to an authorized maintainer.

The protocol's four shorthand invariants are:

> **Load narrowly.**  
> **Write singly.**  
> **Infer explicitly.**  
> **Reconcile durably.**

The deeper rule beneath all four is that an AI proposal or interpretation does not become reality merely because another AI encounters it later.

The transferable result is not merely a set of Markdown schemas. It is a practice: use independent review to challenge AI-generated designs, keep a complexity budget, and require targeted falsification before trusting a mechanism with durable state. Reality OS is one application of that practice, not a substitute for validating it in a new environment.

## What's in here

- **[`ARCHITECTURE.md`](./ARCHITECTURE.md)** explains bounded anchor-based context loading, cooperative write governance, cross-agent question routing, epistemic provenance, trust boundaries, and the reference deployment.
- **[`VALIDATION.md`](./VALIDATION.md)** defines a falsification matrix and separates behavior that has measured evidence from behavior that is specified but not yet empirically tested.
- **[`examples/`](./examples/)** contains genericized templates of the runtime dispatcher, write-lock contract and state, question-outbox contract, and canonical operational queue.
- **[`kit/`](./kit/)** is HQ, the simple path described in [Start here](#start-here): one folder an AI keeps for one person, with no installer. It applies the same habits plus a daily loop meant to help people keep using it.
- **[`starter/`](./starter/)** is the advanced Windows starter described in [Start here](#start-here). It applies four of the habits below (read before writing, show before changing, label what's known, keep a trail) to one person's notes.
- **[`integrations/n8n/`](./integrations/n8n/)** contains an optional handoff framework for getting ready outbox items to their assigned reviewer. The first version is a tested synthetic planner and a dry-run n8n example; live scheduling, agent dispatch, and receipt storage are not implemented.

## What this looks like in practice

The scenarios below are genericized from recurring patterns in the reference deployment. They illustrate how the protocol is used; they are not additional validation results.

**Keep unfinished work visible.** A project log might say that a printer’s estimate assumes delivery is included. An hour later the printer corrects that assumption. A returning assistant can flag the estimate for review while leaving the approved print deadline alone. If nobody recorded the correction and it is outside the current chat, the assistant has no basis to report it. [See the worked handoff](./PERSONAL.md#one-morning-two-conversations).

**Let several AI systems contribute without giving them identical authority.** One AI may audit a project, another may propose an answer, and a third may maintain canonical state. Each contributes through its assigned role and owned files. Agreement among the AIs does not make a proposal true, and no contributor gains canonical authority merely by sounding confident. The protocol preserves useful parallel contribution while keeping the human-visible decision boundary intact.

**Keep routine context cheap without pretending every task is routine.** A session answering a normal status question loads only the registered current-state sections. If it encounters a conflicting fact, an unclear owner, a financial consequence, or another named escalation trigger, it loads the narrowest additional source needed to resolve the issue. Common work stays lightweight; consequential ambiguity earns more context instead of a guess.

## The state model

Reality OS keeps three layers distinct:

1. **Provisional proposal state**—agent outboxes, audits, and working interpretations.
2. **Canonical operational state**—human-facing queues used to coordinate unresolved work.
3. **Durable domain truth**—the owning canonical project, decision, opportunity, or other source-of-truth record.

In shorthand: **proposal ≠ operational queue ≠ durable domain truth**.

A Canonical Reconciler may import a proposal into the operational queue, but that does not make the proposal true. Likewise, an answered queue item is not safely complete until its durable consequence has been written to the owning canonical source.

## What the protocol does

Reality OS specifies cooperative controls for recurring multi-agent failure modes:

- anchor-based bootstraps keep routine context small and name when expansion is required;
- single-writer domains and a cooperative lock reduce collision risk;
- post-lock rereads address plans formed from stale state;
- provisional outboxes let agents propose without direct authority over a shared queue;
- answer-basis metadata keeps inference from masquerading as explicit evidence;
- reconciliation receipts keep reviewed candidates from being silently dropped or repeatedly re-litigated.

These are governance conventions, not hostile-agent containment. Cooperating agents are required to follow them; the files do not themselves provide filesystem permissions, cryptographic isolation, or a technical mutex. See [Trust Boundaries](./ARCHITECTURE.md#5-trust-boundaries-bounded-context-is-not-access-control).

## What has actually been validated

One documented two-case experiment compared a legacy full-orientation path with a scoped anchor-based path. The scoped run loaded approximately **4,811 tokens** of source text versus approximately **50,036 tokens** for the control—a **90.4% reduction**—while answering the in-bootstrap question correctly and correctly escalating for an intentionally out-of-bootstrap question.

That result validates those two behaviors for the tested scope and tasks. It does **not** establish a universal per-request reduction, validate every scope, or prove the rest of the protocol empirically. The architecture optimizes the floor of routine context cost, not a fixed token ceiling. A second scope was activated without the same deliberate escalation probe; that lapse remains disclosed rather than retroactively relabeled as validation.

The full status and untested failure probes are in [`VALIDATION.md`](./VALIDATION.md).

## Reference deployment

The original deployment uses an Obsidian vault with Claude and OpenAI's Codex as file-capable collaborators. Other collaborators contribute through proposals or bounded handoffs, including a local model with read-only access and chat sessions without vault access. The **Canonical Reconciler** role is shared among the participants the human has made eligible writers, through one common commit path, and the human retains final authority over canonical change. Product participation does not imply identical access or write authority; these assignments are examples, not protocol requirements.

## Status

The protocol is a working architecture extracted from a live personal deployment, not a packaged tool (the starter is the packaged part). Adopting it means adapting the contracts in `examples/` to your own scopes, canonical sources, ownership boundaries, and evidence requirements—and validating the resulting behavior in your environment before relying on it.

