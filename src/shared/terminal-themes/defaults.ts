import type { TerminalThemeMap } from './types'

export const DEFAULT_TERMINAL_THEMES: TerminalThemeMap = {
  // Teamerge's dark default: the app's graphite canvas with an ember cursor; ANSI hues from Ghostty.
  'Teamerge Graphite': {
    background: '#111113',
    foreground: '#ededea',
    cursor: '#ff7a1f',
    cursorAccent: '#111113',
    selectionBackground: '#5c3418',
    selectionForeground: '#ffffff',
    black: '#1d1d21',
    red: '#e5736b',
    green: '#9cc480',
    yellow: '#f0c674',
    blue: '#86a8d4',
    magenta: '#c19ad0',
    cyan: '#7fc4ba',
    white: '#c9c9c6',
    brightBlack: '#6e6e74',
    brightRed: '#ff8a80',
    brightGreen: '#b5d98f',
    brightYellow: '#ffd27f',
    brightBlue: '#a3c2ec',
    brightMagenta: '#d7b3e6',
    brightCyan: '#9adbd1',
    brightWhite: '#f5f5f2'
  },

  // Most colors come from Ghostty. Orca raises dark selection contrast because Ghostty's
  // original #3e4451 blends into Codex-style gray instruction blocks.
  'Ghostty Default Style Dark': {
    background: '#282c34',
    foreground: '#ffffff',
    cursor: '#ffffff',
    cursorAccent: '#282c34',
    selectionBackground: '#5a7898',
    selectionForeground: '#ffffff',
    black: '#1d1f21',
    red: '#cc6666',
    green: '#b5bd68',
    yellow: '#f0c674',
    blue: '#81a2be',
    magenta: '#b294bb',
    cyan: '#8abeb7',
    white: '#c5c8c6',
    brightBlack: '#666666',
    brightRed: '#d54e53',
    brightGreen: '#b9ca4a',
    brightYellow: '#e7c547',
    brightBlue: '#7aa6da',
    brightMagenta: '#c397d8',
    brightCyan: '#70c0b1',
    brightWhite: '#eaeaea'
  },

  'Builtin Tango Light': {
    background: '#ffffff',
    foreground: '#2e3434',
    cursor: '#2e3434',
    cursorAccent: '#ffffff',
    selectionBackground: '#accef7',
    selectionForeground: '#2e3434',
    black: '#2e3436',
    red: '#cc0000',
    green: '#4e9a06',
    // Why: Claude-style previews use ANSI accent colors for readable text,
    // so the light theme cannot keep Tango's near-white legacy values.
    yellow: '#8e7700',
    blue: '#3465a4',
    magenta: '#75507b',
    cyan: '#05727e',
    white: '#6a6a6a',
    brightBlack: '#555753',
    brightRed: '#ef2929',
    brightGreen: '#1b7a1b',
    brightYellow: '#6d5a00',
    brightBlue: '#204a87',
    brightMagenta: '#ad7fa8',
    brightCyan: '#034b50',
    brightWhite: '#3d3d3d'
  }
}
