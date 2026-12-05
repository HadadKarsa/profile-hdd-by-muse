# Hadad Karsa — Personal Gateway & Studio Desk Profile

Static 2-page personal website for [hddkrsa.my.id](https://hddkrsa.my.id) built in a **Cozy Lo-Fi Light / Dark Studio** aesthetic with zero build tooling, EN/ID language switching, and Light/Dark studio themes.

## Structure

- `index.html` — **Navbar-Free Personal Gateway**: centered `100svh` doorway with a floating `EN | ID` + theme capsule, interactive Studio Ghibli masked-cartoon emblem with quip bubble, and branching SVG route tree (`/profile`, `/github`, quick `/contact` dialog, plus brewing `/notes` and `/labs` slots).
- `profile/index.html` — **4-Beat Personal Studio Desk**:
  1. Asymmetric Hero Studio with interactive Desk Motto shuffle chip and clean desk vignette.
  2. **On the desk** (60/40 split): 2x2 day-to-day infrastructure clusters paired with a tinted "After hours & tinkering" card.
  3. **The detour**: 2-chapter interactive experience ledger defaulting to `2024–Now` (4 core roles) with a teaser reveal and segmented tabs for the `2021–2023` detour (8 stops) or full timeline.
  4. **The shelf & Drop a note**: balanced 3-column shelf closing into a high-contrast direct contact card.
- `content.json` — single human-friendly source of truth for contact links and all EN/ID copywriting across both pages.
- `assets/styles.css` — shared design tokens (`DM Sans`, `Fraunces`, `IBM Plex Mono`), Daylight/Late-Night Lo-Fi palettes, WCAG AA contrast, and `prefers-reduced-motion` support.
- `assets/app.js` — loads `content.json`, handles theme persistence (`hk-theme`), EN/ID switching (`hk-lang`), gateway branch hover sync, motto shuffler, mobile menu drawer, 2-chapter detour filters + teaser trigger, and clipboard toast.
- `assets/img/` — Studio Ghibli masked cartoon artwork (`hadad-ghibli-badge.jpg` 1:1 emblem, `hadad-studio-desk.jpg` 16:9 studio desk vignette).
- `DESIGN.md` — identity, palette, typography, and layout system documentation.

## Editing copy (`content.json`)

All editable EN and ID copywriting, emblem quips, desk mottos, and contact links live in [`content.json`](content.json):

- Update `contact.email`, `contact.github`, or `contact.linkedin` once to sync all `mailto:` links, profile links, and the Copy Email button.
- Edit `en` and `id` sections (`shared`, `gateway`, `profile`) directly — even from GitHub mobile.
- Add or remove entries in `gateway.quips` or `profile.mottos` (`{ "text", "hint" }`); the UI cycles through any array length automatically.
- Static fallback copy remains in `index.html` and `profile/index.html` so pages stay readable if opened offline via `file://`.

## Identity Boundary

Employer details (PT Bank Rakyat Indonesia / BRI) appear strictly inside the `2024–Now` entries in Beat 3 (`#detour`) of `/profile/index.html` — never in the gateway, profile hero, headline, intro, "On the desk", or shelf.
