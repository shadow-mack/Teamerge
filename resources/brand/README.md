# Teamerge brand

## Name and line

- **Name:** Teamerge, one word, capital T. The command is `teamerge`.
- **Tagline:** Parallel coding agents, together — across every teammate’s machine.
- **Short form:** Parallel coding agents, together.
- **Sub-line:** Every task in its own git worktree. Every teammate’s agents in one window.

## Mark

Two branches converging into one: two teammates’ work merging. The secondary branch is drawn at 60%
opacity.

| File                   | Use                                                              |
| ---------------------- | ---------------------------------------------------------------- |
| `app-icon.svg`         | The app icon: the ember mark on a graphite-black tile.           |
| `menu-bar-mark.svg`    | The macOS menu bar template image: solid black, tinted by macOS. |
| `../teamerge-logo.svg` | The bare white mark, for use on the brand tile in the app.       |

To replace the app icon, overwrite `app-icon.svg` (1024×1024, with the
tile inset 100 px on each side like the current one) and run:

```bash
pnpm build:icons
```

That regenerates `resources/build/icon.icns`, `icon.ico` and `icon.png`, the in-app icons, the mobile app icons, the Graphite (`teamerge-midnight.png`)
and Light variants in `resources/app-icons/`, and the menu bar images in `resources/tray/`. It needs
Google Chrome (to render the SVG) and macOS’s `sips` and `iconutil`.

## Colour

Graphite and ember: the interface stays monochrome, and orange is spent only on the one primary
action, live activity and anything that needs you.

| Token  | Light     | Dark      | Use                                         |
| ------ | --------- | --------- | ------------------------------------------- |
| Ember  | `#b8490b` | `#ff7a1f` | Primary buttons, focus rings, team activity |
| Ink    | `#0b0b0d` | `#0b0b0d` | The brand tile, in both themes              |
| Canvas | `#fbfbfa` | `#111113` | App background                              |
| Chrome | `#f3f3f1` | `#0b0b0d` | Sidebar and window chrome                   |

Light mode uses the deeper ember so white button text clears 4.5:1; dark mode puts near-black
text on the bright ember. The app's own UI colours live in `src/renderer/src/assets/main.css`.
