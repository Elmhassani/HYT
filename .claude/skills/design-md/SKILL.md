---
name: design-md
description: Library of 84 DESIGN.md design-system write-ups (colors, typography, spacing, components, layout rules) analyzed from well-known sites such as Stripe, Linear, Vercel, Notion, Apple and Airbnb. Use when the user wants UI that "looks like", "feels like" or is "in the style of" one of these sites, asks for a DESIGN.md for the project, or wants a ready-made design language to build pages and components against.
license: MIT
metadata:
  source: https://github.com/VoltAgent/awesome-design-md
  source_commit: fcc7028
---

# DESIGN.md library

`designs/<name>.md` holds one DESIGN.md per site. Each covers: overview and mood, color tokens, typography scale, spacing and grid, elevation, shapes and radii, components, and do/don't rules.

Available: 1win, airbnb, airtable, aljazeera, apple, binance, bmw, bmw-m, bugatti, cal, claude, clay, clickhouse, cohere, coinbase, composio, cursor, dell-1996, dji, elevenlabs, expo, ferrari, figma, framer, hashicorp, hp, ibm, intercom, jobright, kraken, lamborghini, linear.app, lovable, mastercard, mercury, meta, minimax, mintlify, miro, mistral.ai, mongodb, mydealz, nerdwallet, nike, nintendo-2001, notion, nvidia, ollama, opencode.ai, oracle, oura, pinterest, playstation, posthog, raycast, renault, replicate, resend, revolut, runwayml, sanity, sap, sentry, shopify, slack, spacex, spotify, starbucks, stripe, supabase, superhuman, tesla, theverge, together.ai, uber, vercel, vodafone, voltagent, warp, webflow, wired, wise, x.ai, zapier

## How to use

1. **Pick a design.** If the user names a site, use its file. If they describe a mood instead ("calm fintech", "dark dev tool", "bold e-commerce"), suggest two or three fitting names and let them choose. Files are long (~700 lines); read only the one(s) you'll use.
2. **Adopt it for the project.** When the user wants it as the project's design language, copy the chosen file to `DESIGN.md` at the project root (ask before overwriting an existing one). Agents and tools that support DESIGN.md read it from there.
3. **Build against it.** Turn the color, type, spacing and radius values into the project's tokens (CSS variables, Tailwind theme, etc.) first, then build components that follow the file's component specs and do/don't rules. Prefer the tokens over hard-coded values.
4. **Fonts.** Many brands use proprietary fonts; use the substitutes each file suggests unless the project has a license for the original.

## Boundaries

These are style references for an original product's look. Borrow the design language (palette, type scale, spacing, component shapes), not the identity: don't reproduce the brand's name, logo, trademarks, copy or imagery, and don't build pages that could pass as that company's site.
