# 1.2studio — DESIGN.md

Design language of 12studio.vercel.app. Tokens live in `src/styles/global.css` (`:root`); copy lives in `src/data/site.ts`.

## 1. Overview and mood

Dark, calm and professional (direction chosen 2026-12-08). The site sells a creative studio in Tetouan: tourism and real estate first, open to every local business. Photos and clear copy carry the page; the interface stays quiet.

- **Orange** (`--acc`) only for the logo dot and the primary button. Headings end with a plain full stop, never an orange one.
- **No camera props** on the page: no lens, no ƒ/ readout, no frame codes (FR 01A), no viewfinder corners, no section labels such as "(01) SERVICES". The logo keeps the ƒ/1.2 idea; that is enough.
- **Motion**: images and text fade in once (`.rv`, `.up`); a short flash when a project card is clicked. Nothing else moves.
- Headline: "Studio de création visuelle et digitale à Tétouan" (EN: "Visual and digital studio in Tetouan, Morocco"). The Darija slogan *Tswira li katbi3* lives in the footer.
- The calm layer is the last block of `src/styles/global.css` ("Sobriété"); read it before changing the look.

## 2. Colour

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0D0D0D` | Page background, dark bands, text on light |
| `--paper` | `#F5F3EE` | Text on dark, light bands (`.light`) |
| `--acc` | `#FF4F1A` | Accent on dark: CTAs, focus ring, dot, the `ƒ/1.2` |
| `--acc-ink` | `#C43D10` | Orange **on light backgrounds** (4.7:1). Never use `--acc` for text on `--paper` (2.97:1) |
| `--mute` | `#A8A6A1` | Secondary text on dark (8:1) |
| `#5E5C58` | — | Secondary text on light (`.light .muted`, 6:1) |
| `--soft` | `#D9D6CF` | Body copy on dark |
| `--edge` | `#7A7772` | Control borders on dark: ghost button, burger, language pill (4.4:1) |
| `--line` | `#2A2A2A` | Hairlines on dark |
| `#C9C5BD` | — | Hairlines on light |

The "Méthode" band is the only full-orange surface: text on it is `--ink` (5.9:1).

Contrast floor: body text ≥ 4.5:1, large text and control borders ≥ 3:1.

## 3. Typography

| Role | Family | Notes |
|---|---|---|
| Display / headings | Space Grotesk 300–700 | `h1` up to 14.5rem, line-height 0.82, tracking −0.065em; `h2` up to 5.5rem, −0.05em |
| Body | Inter 400–600 | 16–17px, line-height 1.55 |
| Readouts / labels | Space Mono 400–700 | 13px (12px minimum, including mobile), tracking 0.08em, uppercase. Reserved for camera-style data: section labels, codes (FR 01A), HUD, prices metadata |

Prices use `font-variant-numeric: tabular-nums`. The slogan *Tswira li katbi3* is Darija in Latin script: mark it `lang="ary-Latn"`.

## 4. Spacing and grid

- Max content width 1320px; side gutter `max(5vw, 20px)`.
- Section padding `clamp(72px, 10vw, 128px)` vertical.
- Section head: mono label in a 180px column, heading beside it, 56px below (40px on mobile).
- Breakpoints: 1080 (packs/steps collapse), 1000 (burger menu), 760 (ƒ/ HUD hidden, client list in 2 columns), 600 (phone).

## 5. Elevation

Flat. Depth comes from dark/light band alternation and hairlines. The one shadow is the WhatsApp button (`0 8px 24px rgba(0,0,0,.35)`) and the compare handle.

## 6. Shapes

- Buttons and pills: fully round (999px), minimum height 44px (52px for `.btn`).
- Images, cards and packs: square corners.
- Dots: the orange dot from the logo, used as separator and marker.

## 7. Components

- **Logo** `1·2studio`: "1", orange dot, "2", "studio" lighter weight. Scales with its parent font size.
- **Buttons**: `.btn.acc` (orange, primary, one per view), `.btn.ghost` (outline, secondary), `.btn.dark` (on the featured pack).
- **Frame** (`Frame.astro`): the viewfinder. Purely visual. If it should lead somewhere, wrap it in a link (`.shot`); never give it `role="button"`.
- **Contact sheet** (`Travaux.astro`): each card is one link to the project page; hover tightens the brackets and turns "VOIR LE PROJET →" orange.
- **Packs** (`Packs.astro`): two groups, never mixed. "Projet ponctuel · payé une fois" (Shooting, Lancement) and "Abonnement · chaque mois" (Suivi mensuel, dashed border). Plain names, no ƒ-numbers. One featured pack (paper background + "LE PLUS DEMANDÉ" badge).
- **Form** (`Contact.astro`): builds a WhatsApp message; nothing is sent to a server. Inline errors under each required field, focus moves to the first error.
- **Before / after** (`Compare.astro`): range input over two images, keyboard accessible.
- **WhatsApp button**: fixed bottom right, orange, respects the safe area.

## 8. Do / Don't

Do
- Use real photos as soon as they exist: drop them in `src/assets/travaux/`, point the project `.md` at them, set `illustration: false`.
- Keep every phone number, price and sentence in `src/data/site.ts`.
- Keep the three camera effects subtle and honour `prefers-reduced-motion` (all of them switch off).

Don't
- Add new motion or overlays on top of content (especially on mobile).
- Put `--acc` text on `--paper`.
- Use gradient text, glass effects or decorative mono.
- Compare a one-off price with a monthly price in the same row.
