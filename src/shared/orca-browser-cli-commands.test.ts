import { describe, expect, it } from 'vitest'
import { parseOrcaBrowserCommand } from './orca-browser-cli-commands'

describe('parseOrcaBrowserCommand', () => {
  it.each([
    ['teamerge click --element e3', null],
    ['teamerge snapshot --page p1', 'p1'],
    ['orca-dev fill --element e2 --text hi --page=p2', 'p2'],
    ["teamerge goto --url https://example.com --page='p3'", 'p3'],
    ['/Users/me/.local/bin/orca screenshot', null],
    ['C:\\Users\\me\\orca\\orca.cmd tab create', null],
    ['orca-ide mouse move --x 1 --y 2', null],
    ['cd app && teamerge click --element e3 --page p4', 'p4'],
    ['git status; ORCA_DEBUG=1 teamerge tab list', null],
    ['teamerge snapshot | head -20', null],
    ['teamerge browser identity get', null]
  ])('matches %s', (command, pageId) => {
    expect(parseOrcaBrowserCommand(command)).toEqual({ pageId })
  })

  it.each([
    'teamerge worktree ls',
    'teamerge terminal send --text "teamerge click"',
    'orcastra click',
    'orca',
    'echo teamerge click',
    'echo "docs; teamerge snapshot --page p1; text"',
    "git commit -m 'run teamerge click | teamerge snapshot'",
    'git log --oneline'
  ])('does not match %s', (command) => {
    expect(parseOrcaBrowserCommand(command)).toBeNull()
  })
})
