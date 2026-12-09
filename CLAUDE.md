# Karber website — working rules

Static site, no build step. The HTML files in this folder are the source of truth.
Read `docs/mistakes.md` before any design or debug session. Decisions and their reasons: `docs/DECISIONS.md`. Deploy and rollback: `docs/RUNBOOK.md`.

## Structure
- `index.html` + one page per technology: `dry-ice.html`, `thermal.html`, `ahu.html`, `cleanroom.html`
- `images/` originals, `images/g/` graded copies used by the pages
- `fx.css` + `fx.js` shared layer and scroll effects (hero parallax, mist, image reveal, `.fx-cutout` for transparent images). Loaded by every page. Respects reduced motion and the pause-animations switch
- `images/layers/` transparent layers (WebP with alpha): mist, hero foreground, machine cutouts
- `training/` technicians' training game (separate app, own `sw.js` cache version)
- Tailwind via CDN (config inline in each page), Lucide icons, Heebo font

## Hard rules
- Hebrew, RTL. Phone and email fields `dir="ltr"`.
- Dark scheme only: dark grey backgrounds, white text, yellow `#FFCA1E` as accent. One logo: `images/logo-kb-light.png`.
- Forbidden words: "שטיפה" (use "הדחה"), "24/7", "ניקיון" (only the slogan "לא קבלן ניקיון" stays).
- Standards wording: "מותאמים ליעדי תקן". Never "עומד בתקן".
- No abrasive blasting and no UHP service anywhere (pages, meta, schema, `llms.txt`).
- No testimonials, no client logos, no statistics without a source.
- Field photos: dry-ice work is shown only with a white coverall.
- AI-generated images: only for illustration, atmosphere layers and cutouts of our own equipment photos. Never in the field gallery or before/after, and never to add people, protective gear or results that were not there.
- Changing a page means updating `sitemap.xml` and `llms.txt` too.
- Changing any file under `training/` means bumping `karber-vN` in `training/sw.js`.

## Who does what
- Only Avia deploys and pushes. Claude prepares files and stops.
- Commit after every finished change, before deploy.
- No secrets, tokens or passwords in this folder. Everything here is published.
