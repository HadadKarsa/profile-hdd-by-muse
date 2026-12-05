# DESIGN.md — Hadad Karsa Personal Gateway & Studio Desk Profile

## Identity & Voice
- **Persona:** Friendly, down-to-earth builder. Platform & infrastructure engineer by day, ex-barista from Pati, weekend tinkerer fueled by iced coffee and pay-as-you-go AI tokens (*"sandang, pangan, papan, token mocin"*).
- **Boundary:** Never mention banking or PT Bank Rakyat Indonesia (BRI) in the gateway, profile hero, headline, intro, "On the desk", or shelf. Employer details belong strictly inside Beat 3 (`#detour`) of `/profile/index.html`.
- **Character motif:** Masked Studio Ghibli + fun cartoon character (derived from Hadad's portrait) used out-of-the-box as an interactive gateway emblem and sunlit studio desk vignette instead of a corporate headshot.

## Mood & Palette — Cozy Lo-Fi Light / Dark Studio
Airy daylight sky-paper in Light mode and cozy midnight slate in Dark mode. All text pairings verified >= 4.5:1 WCAG AA.

### Light Mode (`Daylight Studio`, default)
- `--bg`: `#F3F6FA` (airy studio daylight mist)
- `--surface`: `#FFFFFF` (crisp studio paper)
- `--surface-2`: `#E8EFF7` (soft sky wash)
- `--ink`: `#162033` (deep twilight navy, 15.04:1 on bg)
- `--ink-2`: `#3E4D66` (slate body, 7.88:1 on bg)
- `--muted`: `#556580` (secondary metadata, 5.44:1 on bg)
- `--border`: `#D6E0EC` / `--border-strong`: `#B3C4D8`
- `--accent`: `#2E5CE6` (studio cobalt, 5.11:1 on bg, 5.54:1 on surface)
- `--play-1`: `#B54D12` (warm studio persimmon for motto pin & shelf column heads, 4.80:1 on bg)
- `--play-2`: `#1F6E57` (botanical matcha-pine for live/active indicators, 5.65:1 on bg)

### Dark Mode (`Late-Night Lo-Fi Studio`)
- `--bg`: `#101622`
- `--surface`: `#172031`
- `--surface-2`: `#1F2B40`
- `--ink`: `#EEF3FA` (16.24:1 on bg)
- `--ink-2`: `#C0CCE0` (11.17:1 on bg)
- `--muted`: `#8E9EB8` (6.67:1 on bg)
- `--border`: `#26344B` / `--border-strong`: `#3A4E6E`
- `--accent`: `#7BA4FF` (7.41:1 on bg)
- `--play-1`: `#F49557`
- `--play-2`: `#5AC9A3`

## Typography
- **Display & UI Sans:** `DM Sans` (`wght@400;500;600;700`) — display weights strictly capped at `700` (never `800`) with tight `-0.03em` tracking on primary headings.
- **Editorial Accent Serif:** `Fraunces` (`ital,opsz,wght@1,9..144,500`) — used sparingly for the gateway name accent, profile italic sub-line, "After hours" card header, chapter divider, and paper title.
- **Tabular Mono:** `IBM Plex Mono` (`wght@400;500`) — restricted strictly to `/route` badges, dates (with `font-variant-numeric: tabular-nums`), and tool tags.

## Page Architecture
1. **Navbar-Free Gateway (`/index.html`)**: Centered `100svh` doorway with an in-body floating `.gw-controls` capsule (`EN | ID` + hairline separator + theme toggle), interactive Ghibli emblem + speech bubble, concise headline, and SVG non-scaling-stroke branching tree (`/github`, featured `/profile`, quick `/contact` dialog, plus brewing `/notes` & `/labs` branches).
2. **4-Beat Personal Studio Desk (`/profile/index.html`)**:
   - **Beat 1 (Hero Studio):** Asymmetric 7/5 hero with interactive `#motto-btn` shuffle chip + clean framed studio desk illustration (zero caption).
   - **Beat 2 (On the desk):** Asymmetric 60/40 split — borderless 2x2 day-to-day system clusters paired with a tinted `--surface-2` "After hours & tinkering" studio card.
   - **Beat 3 (The detour):** 2-chapter interactive left-date / right-detail ledger defaulting to `2024–Now` (4 core roles) with an interactive teaser button to flip into the 8-stop `2021–2023` detour or view `Full 2021–2026`.
   - **Beat 4 (The shelf & Drop a note):** Balanced 3-column shelf (Education | Paper & certs | Quick specs & languages) closing into a high-contrast contact card and minimal footer.

## Motion & Accessibility Rules
- Compositor-only transitions (`transform`, `opacity`) and full `prefers-reduced-motion: reduce` support.
- Minimum `44x44px` touch targets on every button/link control, visible `3px` `:focus-visible` rings in both themes, `cursor: pointer` on enabled interactive elements, and zero horizontal overflow across `320px–1440px`.
- Zero-build static HTML/CSS/JS (`/index.html`, `/profile/index.html`, `/assets/`).
