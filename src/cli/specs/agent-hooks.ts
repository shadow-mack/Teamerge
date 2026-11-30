import type { CommandSpec } from '../args'
import { LOCAL_COMMAND_FLAGS } from '../args'

export const AGENT_HOOK_COMMAND_SPECS: CommandSpec[] = [
  {
    path: ['agent', 'hooks', 'prepare-codex'],
    summary: "Prepare a WSL pane's Teamerge-managed Codex home before a shell launch",
    usage: 'teamerge agent hooks prepare-codex',
    allowedFlags: [...LOCAL_COMMAND_FLAGS]
  },
  {
    path: ['agent', 'hooks', 'status'],
    summary: 'Show whether Teamerge-managed agent status hooks are enabled',
    usage: 'teamerge agent hooks status [--json]',
    allowedFlags: [...LOCAL_COMMAND_FLAGS],
    examples: ['teamerge agent hooks status', 'teamerge agent hooks status --json']
  },
  {
    path: ['agent', 'hooks', 'off'],
    summary: 'Disable Teamerge-managed agent status hooks and remove local hook entries',
    usage: 'teamerge agent hooks off [--json]',
    allowedFlags: [...LOCAL_COMMAND_FLAGS],
    examples: ['teamerge agent hooks off']
  },
  {
    path: ['agent', 'hooks', 'on'],
    summary: 'Enable Teamerge-managed agent status hooks',
    usage: 'teamerge agent hooks on [--json]',
    allowedFlags: [...LOCAL_COMMAND_FLAGS],
    examples: ['teamerge agent hooks on']
  }
]
