import type { CommandSpec } from '../args'
import { LOCAL_COMMAND_FLAGS } from '../args'
import { PLUGIN_TEMPLATE_NAMES } from '../plugin-authoring/plugin-template-names'
import { EXIT_CODES_NOTE } from './plugin'

const TEMPLATES = PLUGIN_TEMPLATE_NAMES.join('|')

export const PLUGIN_AUTHORING_COMMAND_SPECS: CommandSpec[] = [
  {
    path: ['plugin', 'create'],
    summary: 'Scaffold a new Teamerge plugin from a template',
    usage: `teamerge plugin create <dir> --template <${TEMPLATES}> [--publisher <name>] [--id <id>] [--name <display name>] [--json]`,
    allowedFlags: [...LOCAL_COMMAND_FLAGS, 'dir', 'template', 'publisher', 'id', 'name'],
    positionalArgs: ['dir'],
    notes: [
      'Writes into a new or empty folder (a .git folder is allowed) and never overwrites; it runs no Git, package install or plugin code.',
      'theme, terminal-theme, icon-theme, syntax and language-pack are content only: loading them never needs approval.',
      'editor and panel run code in a sandboxed frame: loading them prints the access they ask for and needs --approve.',
      'components is a panel written in TSX with Teamerge components and no build step; it also writes the editor typings to .orca/types (see `teamerge plugin types`).',
      'worker-panel is a components panel plus its own TypeScript worker (`main`): requests, posts and storage typed by one src/protocol.ts, with panel and worker tests for `teamerge plugin test`. It needs --approve to load.',
      'hook is a worker-only guard on `terminal.send` that refuses dangerous commands and fails closed (`onError: "deny"`), with a test for `teamerge plugin test`. It needs --approve to load.',
      'The id defaults to the folder name. Leave out --publisher: Teamerge names the publisher after the repository owner (or `local` for a folder). Pass it only to support Teamerge older than 1.4.246, and then it must be that owner.',
      'Runs on the machine that runs this command; it does not reach the Teamerge app.',
      EXIT_CODES_NOTE
    ],
    examples: [
      'teamerge plugin create ./dusk-theme --template theme --publisher acme',
      'teamerge plugin create ./notes-editor --template editor --name "Notes" --json',
      'teamerge plugin create ./todo-panel --template components',
      'teamerge plugin create ./counter --template worker-panel',
      'teamerge plugin create ./guard --template hook'
    ]
  },
  {
    path: ['plugin', 'types'],
    summary: 'Write the TypeScript typings for Teamerge plugins into a plugin folder',
    usage: 'teamerge plugin types <dir> [--json]',
    allowedFlags: [...LOCAL_COMMAND_FLAGS, 'dir'],
    positionalArgs: ['dir'],
    notes: [
      'Writes .orca/types/orca/index.d.ts and .orca/types/tsconfig.json; extend it from the plugin tsconfig (`"extends": "./.orca/types/tsconfig.json"`). `.orca/` ignores itself in Git, and Teamerge skips it when loading a development folder.',
      'The typings match the Teamerge this CLI belongs to. `teamerge plugin dev load` rewrites them for folders that use TypeScript or components panels.',
      'Runs on the machine that runs this command; it does not reach the Teamerge app.',
      EXIT_CODES_NOTE
    ],
    examples: ['teamerge plugin types .']
  },
  {
    path: ['plugin', 'test'],
    summary: "Run a plugin's own tests on this machine, unsandboxed: only for code you trust",
    usage: 'teamerge plugin test [dir] [--json]',
    allowedFlags: [...LOCAL_COMMAND_FLAGS, 'dir'],
    positionalArgs: ['dir'],
    notes: [
      "Not sandboxed: this runs the plugin's code and tests on this machine with your user's full access, outside Teamerge's plugin sandbox. Run it only on code you trust.",
      'Runs every *.test.ts(x) (also .mts, .js, .jsx, .mjs) under the folder, skipping node_modules, .orca, dist and dot-folders. The folder defaults to the current one.',
      "Uses Node's built-in test runner (node:test), or the plugin's own vitest when it has one in node_modules. No config: `teamerge` and `orca/testing` resolve to the files this Teamerge ships, and sources are transpiled and imported exactly as Teamerge loads them.",
      'Runs on the `node` on PATH when it is 20.6 or newer, else on the Node built into Teamerge, so no Node install is needed. It does not reach the Teamerge app.',
      "Exit code: the runner's (0 when every test passes). With --json the runner output goes to stderr and one result object to stdout."
    ],
    examples: ['teamerge plugin test .', 'teamerge plugin test ./todo-panel --json']
  },
  {
    path: ['plugin', 'check'],
    summary:
      'Validate a plugin, render each components panel once on this machine (unsandboxed: only for code you trust), and statically check each custom editor',
    usage: 'teamerge plugin check [dir] [--json]',
    allowedFlags: [...LOCAL_COMMAND_FLAGS, 'dir'],
    positionalArgs: ['dir'],
    notes: [
      "Not sandboxed: this runs the plugin's code on this machine with your user's full access, outside Teamerge's plugin sandbox. Check only code you trust.",
      'Validates like `teamerge plugin validate`, then mounts each `ui: "components"` panel in Node against a stand-in host with the capabilities the manifest declares, and reports runtime errors (with file:line), layouts Teamerge would refuse, and props it would drop.',
      'Runs on the `node` on PATH when it is 20.6 or newer, else on the Node built into Teamerge. It does not reach the Teamerge app.',
      'Exit codes: 0 ok, 1 a panel failed to render or an editor failed its static check (plugin_check_failed), 2 the plugin is invalid (plugin_invalid).'
    ],
    examples: ['teamerge plugin check .', 'teamerge plugin check ./todo-panel --json']
  },
  {
    path: ['plugin', 'validate'],
    summary: 'Check a plugin folder, manifest or catalog the way Teamerge will load it',
    usage: 'teamerge plugin validate <dir|orca-plugin.json|orca-catalog.json> [--json]',
    allowedFlags: [...LOCAL_COMMAND_FLAGS, 'path'],
    positionalArgs: ['path'],
    notes: [
      'Runs the strict checks of `pnpm validate:plugin`: manifest, limits, execution profile, every theme, icon, syntax and translation file, and every file the manifest names.',
      'Offline; never runs plugin code. The result says whether loading needs --approve and what it would grant.',
      EXIT_CODES_NOTE
    ],
    examples: ['teamerge plugin validate .', 'teamerge plugin validate ./dusk-theme --json']
  },
  {
    path: ['plugin', 'inspect'],
    summary: 'Show what a plugin folder contributes, the access it asks for, and its content hash',
    usage: 'teamerge plugin inspect <dir> [--json]',
    allowedFlags: [...LOCAL_COMMAND_FLAGS, 'path'],
    positionalArgs: ['path'],
    notes: [
      'Validates like `teamerge plugin validate`, then hashes the files the way install does.',
      'Use it to show your user exactly what a plugin would be allowed to do before loading it.',
      EXIT_CODES_NOTE
    ],
    examples: ['teamerge plugin inspect ./notes-editor --json']
  },
  {
    path: ['plugin', 'release-entry'],
    summary: "Print the catalog release entry for a plugin folder's committed HEAD",
    usage: 'teamerge plugin release-entry <dir> [--json]',
    allowedFlags: [...LOCAL_COMMAND_FLAGS, 'path'],
    positionalArgs: ['path'],
    notes: [
      'Validates like `teamerge plugin validate`, then hashes the files of HEAD (not the working tree) the way install does, and prints the `releases` entry to paste into orca-catalog.json, plus the `source.path` when the plugin is a subdirectory of its repository.',
      'Offline; runs only local read-only Git and never runs plugin code. Uncommitted changes are left out, with a note.',
      'Fails with plugin_invalid when the folder is invalid, and with invalid_argument when it is not committed in a Git repository or HEAD has no installable release.',
      EXIT_CODES_NOTE
    ],
    examples: [
      'teamerge plugin release-entry .',
      'teamerge plugin release-entry ./gleam-syntax --json'
    ]
  }
]
