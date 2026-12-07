# Approved Design Reference

Source: Claude design canvas https://claude.ai/artifact/HPTYXpPdzJvLT5RvYQbTo6
Page "Clean version of the site you liked", read 2026-12-07 (version `1796637821-4f86`).

| Artboard | Use |
|---|---|
| `Portfolio.dc.html` | Desktop, light (main reference) |
| `PortfolioDark.dc.html` | Desktop, dark (same layout, dark tokens) |
| `PortfolioMobile.dc.html` | Mobile 390 px, light |
| `PortfolioMobileDark.dc.html` | Mobile, dark |
| `MobileMenu.dc.html` | Mobile menu open |

Other pages on the canvas (concepts, options, friend-style draft) were rejected and are **not** references.

## 1. Visual direction

A plain, familiar developer website. Warm off-white page, white cards, thin grey borders, one solid blue accent, bold tight sans headings, monospace for small technical labels. No gradients, glows, blur, glass, floating blobs or emoji.

## 2. Colours

| Token | Light | Dark | Use |
|---|---|---|---|
| bg | `#F7F7F5` | `#0E0F11` | Page background, nav bar, chip fill inside cards |
| surface | `#FFFFFF` | `#16181B` | Cards, outline buttons, social icons |
| border | `#E6E6E1` | `#26292E` | Section dividers, card borders |
| borderStrong | `#CFCFC8` | `#3A3E45` | Outline buttons, form inputs |
| text | `#111214` | `#F1F2F4` | Headings, body emphasis |
| muted | `#555A62` | `#A0A5AD` | Body text, labels |
| accent | `#1F4FD1` | `#1F4FD1` | Filled buttons, role block, photo ring, underline |
| accentText | `#1F4FD1` | `#7EA0F5` | Accent-coloured text (tags, "Let's Connect", icons) |
| on-accent | `#FFFFFF` | `#FFFFFF` | Text on accent |
| status green | `#22A559` | `#22A559` | "Available" dots, response-time icon (mobile) |
| RT logo | bg = text, letters = bg | same rule | Inverted square |

Contrast (approximate): muted on bg 6.6:1 (light), 7.8:1 (dark); white on accent 6.7:1. All pass 4.5:1.

## 3. Typography

- Family: **Geist** (400, 500, 600, 700, 800). Mono: **Geist Mono** (400, 500). Google Fonts.
- Body: 17 px desktop / 16 px mobile, line-height 1.6.

| Element | Desktop | Mobile |
|---|---|---|
| H1 name | 800, `clamp(52px, 7.2vw, 100px)`, lh 0.98, ls −0.05em, two lines | 800, 54 px |
| Role block | 700, `clamp(22px, 2.8vw, 34px)`, lh 1.2, ls −0.03em, white on accent, radius 8, padding 6/16/8 | 700, 22 px |
| Hero description | **Geist Mono 18 px**, muted; key phrase text colour, 600, underline 3 px accent, offset 5 px | Geist Mono 15 px |
| H2 section | 800, `clamp(36px, 4vw, 48px)`, lh 1.05, ls −0.04em | 800, 34 px, centered (except About) |
| H3 card | 700, 18–20 px, ls −0.02/−0.03em | 16–20 px |
| Nav links | 500, 15 px | Menu: 700, 26 px, ls −0.03em |
| Labels / chips / paths | Geist Mono 11–13 px | 11–12 px |
| Buttons | 600, 15–16 px | same |

Headings use **Title Case** (owner's decision; the mobile artboard's sentence case is overridden).

## 4. Spacing, radius, layout

- Container: max-width 1200 px, side padding `clamp(20px, 4vw, 48px)`; mobile 20 px.
- Section: top border 1 px; padding 64 px (Projects 48 px, Resume 40 px); mobile 56 px.
- Desktop sections: min-height = one screen below the 73 px nav (artboard: 827 px at 900 px). Owner's rule: minimum height only, content may grow, never clipped.
- Gaps: 8–12 px inside groups, 16–20 px between cards, 48 × 80 px between columns.
- Radius: 10 px buttons/toggles/logo, 8 px role block/inputs/chips, 6 px small chips, 14 px cards, 16 px large panels, 999 px pills, 50 % social icons and photo.
- No shadows anywhere.

## 5. Navigation

**Desktop bar** (73 px: 14 px padding + 44 px controls + 1 px border), bg colour, bottom border, sticks to top.
- Left: RT square 40 px (inverted) + "Rashik Timalsina" (700, 16 px) over "JAVA · SPRING BOOT" (mono 11 px, muted, ls 0.04em).
- Centre: Home · About · Skills · Projects · Resume · Contact, gap 28 px. Active = text colour, others muted.
- Right: theme toggle 44 × 44, border, radius 10, **moon icon in light mode**; "Hire Me" filled accent, radius 10, padding 11/20.

**Mobile bar**: RT square 44 px (no name), theme toggle 44 px, menu button 44 px with border.

**Mobile menu open** (full screen):
- Same top row; close button filled with text colour (dark square, light X).
- Links stacked, 26 px / 700, 18 px vertical padding, border between rows. Active row shows mono 12 px "you are here" in accent on the right.
- Bottom: full-width "Hire Me" filled accent, then the email in 13 px muted.

## 6. Sections

### Hero (`#home`)
Desktop: two columns.
- Left: H1 → role block → mono description → "Building with [Spring Boot]" (chip: mono 15 px, border, surface) → buttons "View My Work ↓" (filled) + "Download Resume" (outline, download icon) → row of 3 round social icons 44 px + location line with pin icon.
- Right: photo in a circle, 6 px accent ring with 10 px gap, max 380 px; 4 mono badges around it (Java, Spring Boot, PostgreSQL, React); below, pills "● Open to internships" and "Let's Connect" (accentText, links to contact).

Mobile: centered column. Photo 220 px (5 px ring), 3 badges → "Open to internships" pill → H1 → role → description → "Building with" → full-width stacked buttons → 48 px social icons → location line.

### About (`#about`)
Desktop: left column = H2 "About Me" + definition list (Based in / Studying / Focus / Status with green dot), rows split by borders. Right column = bio at 19 px muted (first phrase in text colour, 600) + stats strip: one bordered surface box, cells split by vertical borders, value 800 34 px, label 14 px muted.
Mobile: H2 → bio 16 px → 2 × 2 stat cards → definition list.
No photo in About.

### Skills (`#skills`)
Desktop: H2 left-aligned, no subtitle. Grid of group cards (`minmax(340px, 1fr)`): card = surface, border, radius 14, padding 26; H3 18 px; chips 15 px / 500, radius 8, border, bg fill. No icons, no counts.
Mobile: centered H2; each group = H3 16 px + line to the right; items in a **3-column grid** of tiles (min-height 52 px, centered text 14 px).

### Projects (`#projects`)
Desktop: H2 left + "View all on GitHub ↗" link on the right (600, underlined). Grid `minmax(320px, 1fr)`, gap 16. Card: surface, border, radius 14.
- Top strip: mono 12 px muted repo path ("RashikTimalsina/RTStore") + tag in accentText, bg fill, bottom border.
- Body: H3 20 px, description (3-line clamp), tech chips (mono 12 px, border, radius 6), "Code ↗" link with GitHub icon on the right.
Mobile: centered H2 + link below; cards stacked; full description; "View source ↗".
No gradient banners.

### Resume (`#resume`)
Desktop: left = H2 "My Resume", short text, buttons "View Resume" (filled, eye icon) + "Download PDF" (outline). Right = full resume preview in a framed panel (surface, border, radius 16, padding 12; inner white page radius 8) shown at **full page height that fits the screen**.
Mobile: centered H2 + text → full-width preview → stacked buttons.
The artboard shows no modal; the existing modal is restyled with the same tokens.

### Contact (`#contact`)
Desktop: left = H2 "Let's Work Together", intro text, list rows (Email / Location / LinkedIn "Rashik Timalsina ↗") split by borders, response-time line with clock icon. Right = form panel (surface, border, radius 16, padding 28), 2-column grid: Name | Email, then Subject and Message full width, submit full width. Inputs: 16 px, padding 12/14, border borderStrong, radius 8, bg fill. Labels 15 px / 600.
Mobile: centered H2 + text → three icon cards (40 px icon square, accentText) → response-time pill (green clock) → stacked form.

### Footer
One row: "© 2026 Rashik Timalsina" left, "Kathmandu, Nepal" right, 14 px muted, top border. Mobile: one centered line.

## 7. Interaction principles

The artboards are static. From the design rules agreed earlier:
- Hover: colour or border change only. No glow, no scale, no lift.
- Visible keyboard focus on every control.
- Touch targets at least 44 px.
- Motion: small fades at most; reduced-motion users get none; no infinite animations.

## 8. Comparison with the current application

| Element | Reproduce directly (styling) | Needs JSX structure change | New presentation-only element | Conflicts / needs decision |
|---|---|---|---|---|
| Tokens, fonts | ✔ `index.css` | | | |
| Navbar desktop | colours, sizes | name + subtitle block next to logo | subtitle text | Links stay `<button>` + `scrollTo` (artboard uses `<a href>`) |
| Mobile menu | | full-screen panel below bar, bottom Hire Me + email | "you are here" marker, email line | No body scroll lock or Escape today (adding = behaviour change) |
| Theme toggle | ✔ | icon swap (moon in light) | | |
| Hero | | two-column layout; photo moves in from About; typewriter removed | badges, pills, "Building with" chip, location line | Existing down-arrow (owner added it) is not in the artboard; role text "Java Backend Developer" (owner) vs artboard "Full Stack Java Developer" |
| About | | remove photo; facts list; stats strip | facts list | Copy and stats differ (see plan, Decisions) |
| Skills | | group cards, mobile 3-col grid | | "Spring Security" and Backend-first order are new data |
| Projects | | top strip, link moves to header | repo path, tag | Descriptions/tech/tags differ; repo link issues |
| Resume | | two-column layout, large preview | | Modal restyle only |
| Contact | | info rows, 2-col form grid | | Intro text and placeholder differ; all form logic stays |
| Footer | | | | Artboard has no nav links or social icons; current footer has both (removing = removing working links) |
| BackToTop | restyle | | | Not in artboard; keep |
| Section backgrounds | | `.section-alt` wrappers in `Index.tsx` | | Artboard uses one background for all sections |
