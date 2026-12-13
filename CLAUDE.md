# Karber website — working rules

Static site, no build step. The HTML files in this folder are the source of truth.
Read `docs/mistakes.md` before any design or debug session. Decisions and their reasons: `docs/DECISIONS.md`. Deploy and rollback: `docs/RUNBOOK.md`.

## Structure
- `index.html` + one page per technology: `dry-ice.html`, `thermal.html`, `ahu.html`, `cleanroom.html`
- `images/` originals, `images/g/` graded copies used by the pages, `images/g/sm/` 1300px copies for phones (via `srcset`). A smaller copy must keep the exact aspect ratio, because the line layers use the photo's own pixel coordinates
- `fx.css` + `fx.js` shared visual layer: hero depth on scroll and mouse, image reveal, hairlines over photos (`.fx-lines`: thin SVG lines fitted to real edges of each photo, drawn right to left), mist (dry-ice page only), `.fx-cutout` for transparent images. Loaded by every page. Respects reduced motion and the pause-animations switch
- `images/layers/` transparent layers (WebP with alpha): mist, hero foreground, machine cutouts
- `training/` technicians' training game (separate app, own `sw.js` cache version)
- Tailwind via CDN (config inline in each page), Lucide icons, Heebo font

## Hard rules
- Hebrew, RTL. Phone and email fields `dir="ltr"`.
- Dark scheme only: near-black backgrounds (`#141518` main, `#1A1B1F` alternate and header, `#0E0F11` deepest; borders `#35373C`), white text, yellow `#FFCA1E` as accent. One logo: `images/logo-kb-light.png`.
- Forbidden words: "שטיפה" (use "הדחה"), "24/7", "ניקיון" (only the slogan "לא קבלן ניקיון" stays).
- Standards wording: "מותאמים ליעדי תקן". Never "עומד בתקן".
- No abrasive blasting and no UHP service anywhere (pages, meta, schema, `llms.txt`).
- No testimonials, no client logos, no statistics without a source.
- Field photos: dry-ice work is shown only with a white coverall.
- Photos stay as shot: never darkened, filtered or blurred. No text on photos. Hairlines are few and quiet: each sits on a real edge of the picture, keeps to the length of that edge, never crosses a person, and where it leaves the photo it fades out just past the frame. A line never hangs inside a photo with both ends, and never runs across the whole picture. Lines start drawing only after their photo has loaded.
- Nothing about a client's facility anywhere (type of equipment, sector, process, numbers, schedule).
- AI-generated images: only for illustration, atmosphere layers and cutouts of our own equipment photos. Never in the field gallery or before/after, and never to add people, protective gear or results that were not there.
- Changing a page means updating `sitemap.xml` and `llms.txt` too.
- Changing any file under `training/` means bumping `karber-vN` in `training/sw.js`.

## Who does what
- Only Avia deploys and pushes. Claude prepares files and stops.
- Commit after every finished change, before deploy.
- No secrets, tokens or passwords in this folder. Everything here is published.
