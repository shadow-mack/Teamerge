<h1 align="center">
  <img src="resources/brand/app-icon.svg" alt="" width="104" /><br />
  Teamerge
</h1>

<p align="center"><strong>Parallel coding agents, together, across every teammate’s machine.</strong></p>

<p align="center">
  An agentic development environment (ADE) for teams.<br />
  Run Claude Code, Codex and Cursor side by side, each task in its own git worktree.<br />
  Every teammate’s agents in one window. No account to make. End-to-end encrypted.
</p>

<p align="center">
  <a href="https://github.com/shadow-mack/Teamerge/releases/latest/download/teamerge-macos-arm64.dmg"><strong>Download for macOS</strong></a> ·
  <a href="docs/install.md">Install guide</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#build-from-source">Build from source</a>
</p>

<p align="center">
  <img src="docs/assets/teamerge/team-people.png" alt="The Teamerge Team hub, showing a teammate's agents working live on their own laptop" width="880" />
</p>

## Why Teamerge

Starting coding agents is easy. Running several of them, while your teammates run several of theirs in
the same repository, is where it gets hard: who is changing which file, how work moves from one person
to another, and how it all lands without a pile of conflicts.

Teamerge is a multiplayer ADE for that part: a desktop app that runs the agents you already use. Run Claude
Code, Codex and Cursor at the same time, in the same repository: each task gets its own git worktree,
so the agents never overwrite each other, and every teammate’s agents show up in one Team hub, live,
while they run on their own laptops.

## What you can do

### See your whole team’s agents, live

Teammates’ agents appear in your Team hub while they run on _their_ machines. Open a shared pane to
watch it live; typing into it sends keystroke requests the owner approves. Owners can mute viewers,
and every remote keystroke is logged.

### Catch collisions before the merge

<img src="docs/assets/teamerge/collisions.png" alt="The Collisions screen listing files shared by several tasks, marked Conflict" width="880" />

Each workspace shows the files it shares with other tasks, yours or a teammate’s, and turns red when a
merge would conflict. Agents can **claim** files, and a pre-edit hook warns an agent before it edits a
file another task is changing.

### Hand work between people

**Hand Off** a task with a brief Teamerge drafts from its branch and changes. Your teammate presses
**Take**, and their agent continues on the same branch. With **Request Review**, reviewers comment on
lines from their own machine, and the comments are typed straight into your agent.

### Land everything in one go

<img src="docs/assets/teamerge/landing-queue.png" alt="The Landing Queue after Land All: two tasks landed and one skipped with the reason" width="880" />

**Ready to Land** and **Land All** merge finished tasks one after another. A task that would conflict
or has uncommitted changes is skipped with the reason, and the rest keep going. Local landings can be
undone.

### Race agents and keep the best

<img src="docs/assets/teamerge/race.png" alt="A race between a Claude and a Codex attempt, compared file by file" width="880" />

Give one task to 2–4 agents at once, compare their runs file by file, press **Keep This One**, and the
other attempts are removed.

### And the rest

- **Child tasks that are real branches.** A child task branches from its parent and merges back into it,
  with **Update from Parent** and **Merge All Ready**.
- **Stage and discard by hunk.** Stage, unstage or discard individual hunks, with **Undo**.
- **Agent-to-agent messages.** `teamerge send <teammate or task> "…"` and `teamerge inbox`, end-to-end
  encrypted across machines.
- **Shared notes.** Markdown notes the whole team edits, mirrored to `.teamerge/notes` in the repository.

## How it works

```mermaid
flowchart LR
  subgraph A["Your Mac"]
    A1["Teamerge"] --- A2["agents, one worktree per task"]
  end
  subgraph B["Teammate's Mac"]
    B1["Teamerge"] --- B2["agents, one worktree per task"]
  end
  A1 <-- "sealed envelopes" --> R["Relay your team hosts"]
  R <-- "sealed envelopes" --> B1
  G[".teamerge/team.json in your repo"] -. "who is on the team" .- A1
  G -. "who is on the team" .- B1
```

- **No account.** Your identity is a key pair on your own machine.
- **The roster lives in your repo.** `.teamerge/team.json` lists the team, so anyone who can push is on
  it.
- **Your team runs the relay.** Traffic goes through `teamerge relay`, on your network or a server you
  choose, and the relay only ever sees sealed envelopes.
- **Your code stays with you.** Code, prompts, terminals and agent conversations stay on your machine or
  travel directly to your teammates through that relay. Builds from this repository send no usage
  analytics. See [Privacy](docs/privacy.md).

## Install

Teamerge runs on Macs with Apple silicon (M1 or later). There is no Intel build yet. Download
[`teamerge-macos-arm64.dmg`](https://github.com/shadow-mack/Teamerge/releases/latest/download/teamerge-macos-arm64.dmg) from the
[latest release](https://github.com/shadow-mack/Teamerge/releases/latest), open it and drag Teamerge to Applications.

The build is not notarized by Apple yet, so the first launch needs one extra step in **System Settings →
Privacy & Security**. The [install guide](docs/install.md) walks through it.

Bring your own agents: Teamerge runs the coding agent CLIs you already have installed, such as Claude
Code, Codex and Cursor’s `cursor-agent`.

## Quick start

1. **Add a repository**: a git checkout you already have.
2. **Create a team**: open **Team** in the sidebar and choose **Create Team**, or **Host on This Mac** to
   run the relay on your network.
3. **Commit and push `.teamerge/team.json`.**
4. **Teammates join**: they open the same repository, choose **Join Team**, and push the roster.
5. **Start tasks**: each one gets its own worktree and agent. Hand off, review, race and land from the
   Team hub.

## The `teamerge` CLI

Agents and people use the same commands. The app puts `teamerge` on every agent’s `PATH`, so an agent
can check for collisions or message a teammate on its own.

| Command                               | What it does                                                           |
| ------------------------------------- | ---------------------------------------------------------------------- |
| `teamerge context`                    | Tasks here and on teammates’ machines, claims, overlaps with yours     |
| `teamerge why <file>`                 | Who is changing or has claimed a file, and the commits behind it       |
| `teamerge risk [file…]`               | Exits with code 3 when merging your task would conflict                |
| `teamerge claim <file…> --note "why"` | Claim files; `teamerge release [file…]` and `teamerge claims`          |
| `teamerge install-hooks`              | Claude Code PreToolUse hook that warns before editing a contested file |
| `teamerge send <to> <msg>`            | Message a teammate or task; read yours with `teamerge inbox`           |
| `teamerge relay --port 7787`          | Run the team’s end-to-end encrypted relay                              |
| `teamerge whoami`, `teamerge team`    | Your identity and the team roster                                      |

## Build from source

Requires Node 24 and pnpm 12 (pinned in `package.json`).

```bash
pnpm install
pnpm dev
```

To build the macOS app and disk image locally, see [docs/packaging.md](docs/packaging.md).

<details>
<summary><strong>Code map</strong></summary>

- `src/main/teamerge/core/`: git engine (hunks, child branches, landing queue, races, collisions,
  claims), identity and encryption, relay server and client. No Electron imports; shared with the CLI.
- `src/main/teamerge/teamerge-service.ts`, `pane-share.ts`, `pty-tap.ts`: presence, live panes, inbox.
- `src/main/ipc/teamerge/`, `src/preload/api/teamerge-*.ts`: `window.api.teamerge`.
- `src/renderer/src/components/teamerge/`: the Team hub and in-app integrations.
- `src/main/teamerge/cli/teamerge-cli.ts`: the `teamerge` CLI.

Tests: `pnpm exec vitest run --config config/vitest.config.ts src/main/teamerge` (real git repos and a
real relay).

</details>

## Credits and license

Teamerge is a fork of [Orca](https://github.com/stablyai/orca) (MIT), and builds its team layer on
Orca’s worktree-per-task agent workflow. Orca’s original README is at
[docs/readme/README.orca.md](docs/readme/README.orca.md).

MIT, like Orca.
