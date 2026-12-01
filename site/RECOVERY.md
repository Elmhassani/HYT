# Source recovery

The site was first deployed from a local folder with the Vercel CLI, and its source was never committed.
On 2026-12-01 the source was rebuilt in this folder:

- 38 files downloaded byte-exact from the last working deployment (`dpl_Fny9CEh4obfUtbbnYE9sBXTe8BEC`) and checked against its hashes.
- The rest (`site.ts`, `global.css`, `camera.js`, `Base.astro`, `Hero.astro`, `Travaux.astro`, `Contact.astro`, `Frame.astro`, `Studio.astro`, `ProjetPage.astro`, `LegalPage.astro`, `content.config.ts`) were rewritten from the live site's compiled HTML/CSS/JS. They are not byte-identical to the originals.

If the original local folder still exists, compare it before overwriting anything here.
