---
name: run-hyt
description: Run, serve, screenshot and smoke-test the Hôtel Regina demo site (index.html at the HYT repo root, deployed on Vercel). Use when asked to start or preview the site, take a desktop/mobile/dark/EN screenshot, test the WhatsApp booking form, or check a change to index.html works in a real browser.
---

The repo is one static page: `index.html` (~930 KB, all photos inlined as base64, one inline `<script>`, Google Fonts from the CDN). No package.json, no build. Drive it with `.claude/skills/run-hyt/driver.mjs`: it serves the repo root on a throwaway local port and opens it in headless Chromium through Playwright. All paths below are relative to the repo root.

## Prerequisites

Node 22 and Playwright with Chromium. In the Claude Code cloud container both are pre-installed (`/opt/node-tools/node_modules/playwright`); the driver finds that copy by itself. Nothing to install.

## Run (agent path)

```bash
node .claude/skills/run-hyt/driver.mjs smoke                 # ~14 s, exit 1 if any check fails
node .claude/skills/run-hyt/driver.mjs smoke --fix-viewport  # same, with the missing viewport tag injected
```

`smoke` checks desktop (1440x900) and phone (390x844): 5 room cards and 7 walking stops rendered by JS, SVG facade drawn, 7 inline photos decoded, WhatsApp links wired, no horizontal overflow, FR→EN toggle and its localStorage persistence, `#presentation` hiding the yellow demo banner, no JS errors, and the booking form producing the right WhatsApp message. It writes `/tmp/hyt-shots/desktop.png` and `mobile.png`. **Look at them.**

Single actions:

```bash
node .claude/skills/run-hyt/driver.mjs shot --mobile --fix-viewport --lang en   # -> /tmp/hyt-shots/mobile-fixvp-en.png
node .claude/skills/run-hyt/driver.mjs shot --dark --section chambres           # -> desktop-dark-chambres.png
node .claude/skills/run-hyt/driver.mjs shot --full --hash presentation          # whole page, no demo banner
node .claude/skills/run-hyt/driver.mjs book 2027-01-10 2027-01-12 4 --lang en   # fills form, prints the wa.me URL + message
node .claude/skills/run-hyt/driver.mjs eval "document.querySelectorAll('#rooms .room').length"
```

| option | effect |
|---|---|
| `--mobile` | 390x844, DPR 2, touch |
| `--dark` | `prefers-color-scheme: dark` (the page uses `light-dark()` colours) |
| `--lang fr\|en` | clicks the FR/EN toggle |
| `--hash presentation` | client presentation mode (demo notes hidden) |
| `--section <id>` | scroll to `histoire`, `chambres`, `terrasse`, `quartier` or `contact` before the shot |
| `--full` | full-page screenshot |
| `--fix-viewport` | injects `<meta name="viewport">` (see Gotchas) |
| `--no-fonts` | block Google Fonts (offline); falls back to Georgia/system-ui |
| `--url <https://…>` | drive a deployed copy (e.g. the Vercel preview) instead of the local file |
| `--out <file.png>` | screenshot path |

Outbound links (wa.me, booking.com, google.com/maps) are intercepted: the driver records the URL and never leaves the page.

## Run (human path)

```bash
node .claude/skills/run-hyt/driver.mjs serve 8080   # -> http://127.0.0.1:8080/ ; stop with Ctrl-C
lsof -ti:8080 -sTCP:LISTEN | xargs -r kill           # if it was started in the background
```

The server refuses dotfiles, so `/.git/config` and `/.claude/` return 404.

## Editing the site

`index.html` is generated: the readable source is `clients/hotel-regina/demo-site/source-template.html` in the project's shared files, with `{{IMG:name}}` placeholders that `build.py` replaces with base64 JPEGs. For a small text or CSS change, edit `index.html` directly (search for the `data-i18n` key; the EN strings live in the `EN` object in the script, rooms in `ROOMS`, walking stops in `STOPS`) and re-run `smoke`. Never `cat` the file: the base64 makes every line enormous. Strip it first:

```bash
sed -E 's/data:[^"'"'"')]{200,}/DATA/g' index.html > /tmp/stripped.html   # 930 KB -> 39 KB
```

## Gotchas

- **No `<meta name="viewport">`, no `<!doctype>`, no `<html>`/`<head>`.** The page was exported as an artifact body, whose host adds those. Served raw (Vercel), a phone lays it out at 980 px and shrinks it: the desktop nav shows, the sticky WhatsApp bar (`.mbar`, `max-width:700px`) never appears, and the Booking button sits on top of the facade. `smoke` reports this as 2 FAILs on mobile until the tag is added to `index.html`. `--fix-viewport` previews the fixed layout.
- **The facade windows light up one by one** (`setTimeout` 400 ms + 140 ms each). The driver waits ~3.8 s after load; shoot earlier and the facade is dark.
- **Language sticks.** The choice is saved in `localStorage["regina-lang"]`, and an `en*` browser locale starts the page in English. Each driver run is a fresh profile, so every run starts in FR unless you pass `--lang`.
- **Date inputs show `mm/dd/yyyy`** in headless Chromium whatever the locale; fill them with ISO values (`2027-01-10`). Setting `#d1` alone does not update `#d2`: dispatch `change` (the `book` command does).
- **The WhatsApp number** (`const WA = "212668850350"`) is flagged "à confirmer" in the code itself.

## Troubleshooting

- **`mobile: sticky WhatsApp bar visible` FAIL, `innerWidth` = 980**: the missing viewport tag above, not a CSS bug.
