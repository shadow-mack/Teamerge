---
name: orca-cli
description: >-
  Operate Teamerge-managed worktrees, folder contexts, terminals, repos, automations, worktree
  comments, and Teamerge's embedded browser through the `teamerge` CLI. Use when the user says
  "$orca-cli", "Teamerge worktree", "child worktree", "spawn codex/claude in a worktree",
  "read/wait/send Teamerge terminal", "handoff" / "handover" / "give this to another agent", or
  "Teamerge browser". Prefer it over raw git worktree, ad hoc PTYs, or Computer Use when Teamerge
  state is involved. Use Computer Use only when a visible window needs GUI control that a
  CLI, filesystem, or API cannot do.
---

# Teamerge CLI

This discovery stub loads the version-matched guide from the Teamerge executable used for this session.

## Resolve the CLI for this session

Choose the executable once and reuse it for every later command:

- If the `ORCA_CLI_COMMAND` environment variable is set, use its value. Teamerge exports this
  for managed WSL sessions.
- Otherwise, in a dev checkout whose session exposes `ORCA_DEV_REPO_ROOT`, use `orca-dev`.
- Otherwise, on Linux outside a Teamerge-managed terminal, use `orca-ide`. Never run bare
  `teamerge` there — outside Teamerge's terminals it normally resolves to the
  GNOME Teamerge screen reader (`/usr/bin/orca`) and starts speech on the user's machine.
- Otherwise, use `teamerge`.

Below, `ORCA` is a placeholder for the executable you resolved. Substitute it before
running anything; do not create a shell variable or run `ORCA` literally. This works the
same way in POSIX shells, PowerShell, and cmd.exe.

If the selected executable cannot run, report its exact error and stop. Do not fall through
to another executable, which could silently target a different Teamerge build.

## Load the version-matched guide before running Teamerge commands

```text
ORCA skills get orca-cli
```

Prefer `--json`. Use the selected executable's `--help` for commands or flags the guide does
not cover. If a command reports that Teamerge is not running, start it with `ORCA open --json`
and retry. If it fails with `runtime_access_denied`, your sandbox blocked the connection:
re-run it with escalated permissions, and do not run `ORCA open` or restart Teamerge. If
`skills get` is unknown, explain that updating Teamerge restores the guide; use `--help` for
read-only discovery and do not guess unsupported commands.
