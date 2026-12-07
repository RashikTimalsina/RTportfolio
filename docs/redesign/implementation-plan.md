# Implementation Plan

Based on `functional-baseline.md` and `approved-design-reference.md`.
Status: **draft, waiting for owner approval.** No source file is changed until each stage is approved.

## Ground rules for every stage

- Branch `redesign-site` only. No commit, push, merge, branch switch or deploy.
- One stage at a time. After each: `git diff --stat`, `git diff`, list touched functional expressions, `vite build`, `tsc --noEmit`, `vitest run`, then owner checks in the browser (`npm run dev`) and approves the next stage.
- No new dependencies. No config changes beyond the already-made `tailwind.config.ts`.
- Never send a test message through Formspree.
- Kinds of change used below:
  - **P** = presentation only (classes, CSS)
  - **S** = structural JSX (moving or wrapping elements, no logic change)
  - **N** = new presentation-only element (text, decorative markup)
  - **F** = touches functional code (only where already approved, named explicitly)

## Stage 0: Repository maintenance (done)

`.gitignore`: `temp/` restored next to `CLAUDE.md`. Uncommitted, separate from the redesign.

## Stage 1: Design tokens and typography

| Item | Detail |
|---|---|
| Files | `src/index.css` (only). `tailwind.config.ts` already done, kept as is. |
| Current | Inter font, blue-purple HSL tokens, gradient/glow/glass classes. |
| Change (P) | Google Fonts import → Geist 400–800 + Geist Mono 400–500. Set tokens from the reference (HSL below). Add `--border-strong`, `--accent-text`, `--nav-h: 73px`. `--accent` becomes a neutral hover fill; `--secondary`/`--muted` = `#EFEFEC` / `#1D2024`; `--radius: 10px`. `html { scroll-padding-top: var(--nav-h) }`; smooth scroll only when `prefers-reduced-motion: no-preference`. Add `.section-screen` (min-height one screen below the nav from `md` up). **Neutralise** legacy classes (`gradient-text` → accent-text colour, `gradient-bg` → solid primary, `gradient-border` → plain border, `glass*` → surface + border without blur, `shadow-glow*` vars → none, `section-alt` → transparent). Remove the unused `animate-blob`, `animate-float`, `dot-grid`, `grain` and their keyframes. Body font-feature settings for Inter removed. |
| Protected | Nothing functional in this file. |
| Effect | Every component changes look at once (font, colours, no gradients). No JSX touched. |
| Verify | Build/tsc/tests. Browser: both themes, every section readable, no invisible text, toasts/tooltip still visible. |

Token values (HSL for `hsl(var(--x))`):

| Token | Light | Dark |
|---|---|---|
| `--background` | `60 11% 96%` (#F7F7F5) | `220 10% 6%` (#0E0F11) |
| `--foreground` | `220 8% 7%` (#111214) | `220 12% 95%` (#F1F2F4) |
| `--card`, `--popover` | `0 0% 100%` | `216 10% 10%` (#16181B) |
| `--primary` | `224 74% 47%` (#1F4FD1) | `224 74% 47%` |
| `--primary-foreground` | `0 0% 100%` | `0 0% 100%` |
| `--accent-text` | `224 74% 47%` | `223 86% 73%` (#7EA0F5) |
| `--secondary`, `--muted`, `--accent` | `60 9% 93%` (#EFEFEC) | `214 11% 13%` (#1D2024) |
| `--muted-foreground` | `217 7% 36%` (#555A62) | `217 7% 65%` (#A0A5AD) |
| `--border`, `--input` | `60 9% 89%` (#E6E6E1) | `218 10% 16%` (#26292E) |
| `--border-strong` | `60 7% 80%` (#CFCFC8) | `218 8% 26%` (#3A3E45) |
| `--ring` | = primary | `223 86% 73%` |
| `--success` | `145 66% 39%` (#22A559) | same |
| `--destructive` | unchanged | unchanged |

## Stage 2: Navbar and theme toggle

| Item | Detail |
|---|---|
| Files | `src/components/Navbar.tsx`, `src/components/ThemeToggle.tsx` |
| Current | Transparent bar that blurs on scroll; gradient "RT" and Hire Me; pill highlight with `layoutId`; side panel mobile menu with blur. Toggle shows sun in light mode. |
| Change | **P**: solid bg bar with bottom border at all times, 73 px tall; links 15 px/500, active = foreground, others muted; Hire Me filled primary, radius 10; toggle 44 px bordered square. **S/N**: name + "JAVA · SPRING BOOT" next to the RT square (desktop); mobile menu becomes a full-screen panel below the bar (`top: var(--nav-h)`), big stacked links with dividers, "you are here" on the active link, Hire Me + email at the bottom; menu button looks filled when open. **P**: ThemeToggle shows Moon in light, Sun in dark (only which icon renders per state). The slide-down entrance and the sliding `layoutId` pill are removed; menu fades in. |
| Protected | `scrolled`, `open`, `active` state; both `useEffect`s; observer `rootMargin`; `scrollTo` (scroll + close); `links`; `HIRE_ME_HREF`, `target`, `rel`; every `onClick`; aria-labels; `useTheme()` and `onClick={toggleTheme}`; ThemeToggle still rendered twice (desktop + mobile), as today. |
| Note | `scrolled` state stays in use for a subtle change (for example border colour) so no logic becomes dead. |
| Verify | Each link scrolls to its section with the heading visible under the bar; active highlight follows scroll; logo → top; Hire Me opens mail app; mobile: open, tap a link (scrolls + closes), close button, Hire Me closes menu; toggle switches theme, survives reload; resize across 768 px. |

## Stage 3: Hero (+ page loader)

| Item | Detail |
|---|---|
| Files | `src/components/Hero.tsx`, `src/pages/Index.tsx` |
| Change | **S/N**: two-column desktop layout per reference; centered mobile column; photo `/about.jpg` moves here with accent ring and mono badges; role block; mono description with underlined phrase; "Building with Spring Boot" chip; pills "Open to internships" and "Let's Connect"; location line; round social icons. **F (approved 2026-12-06)**: remove `Typewriter` and its `roles`; remove the 0.8 s fake loader (`loading` state + `useEffect` + spinner) in `Index.tsx`. |
| Protected | `scrollTo`; "View My Work" → `projects`; "Download Resume" → `resume`; socials and their `target` rule; `visible` + scroll listener + arrow → `about` (see Decision D2); section `id="home"`. "Let's Connect" uses the existing `scrollTo("contact")`. |
| Verify | Buttons scroll correctly; social links open correctly; photo loads; no layout jump on first load; Home/logo click shows the same view as first load; phone width: no sideways scroll. |

## Stage 4: About

| Item | Detail |
|---|---|
| Files | `src/components/About.tsx` |
| Change | **S**: remove photo column and "Available for work" photo badge; desktop: H2 + facts list left, bio + stats strip right; mobile: H2 → bio → 2×2 stats → facts list. **N**: facts list. Content per Decision D1. Remove `section-alt` class. |
| Protected | `id="about"`. |
| Verify | Both themes, both widths; text matches approved content exactly. |

## Stage 5: Skills

| Item | Detail |
|---|---|
| Files | `src/components/Skills.tsx` |
| Change | **S/P**: H2 left (desktop) / centered (mobile), no subtitle; desktop group cards with chips; mobile group label + divider + 3-column tile grid; no icons, no counts. Group order and items per Decision D1. |
| Protected | `id="skills"`; data stays in the same file. |
| Verify | Long names ("Spring Security", "HTML5 Audio API") wrap without overflow at 320–390 px. |

## Stage 6: Projects

| Item | Detail |
|---|---|
| Files | `src/components/Projects.tsx` |
| Change | **S/P**: header row with "View all on GitHub ↗" (replaces bottom button, same URL); cards with mono repo-path strip + tag, title, 3-line description, mono tech chips, "Code ↗" link; mobile stacked with "View source ↗". Repo path derived from the existing `github` URL. **N**: `tag` field per Decision D1. The unused `gradient` field is left in the data (no unrelated cleanup). |
| Protected | Each card's GitHub link and `aria-label`; the `p.demo !== "#"` rule for the Live Demo link; `id="projects"`. |
| Verify | Every repo link opens the right repo (see Decision D4). |

## Stage 7: Resume

| Item | Detail |
|---|---|
| Files | `src/components/Resume.tsx` |
| Change | **S/P**: desktop two columns (text + buttons left, framed full preview right, height limited to fit one screen); mobile stacked. Modal restyled: solid dark overlay without blur, card with tokens, preview fits the screen. Placeholder card restyled. |
| Protected | `open` state; Escape `useEffect` and scroll lock; backdrop `onClick`; inner `stopPropagation`; close button; `imgError` + `onError`; `RESUME_PDF`/`RESUME_IMAGE`; both `download="Rashik_Timalsina_Resume.pdf"` links; `id="resume"`. |
| Verify | Open/close by button, Escape, backdrop; inner click keeps it open; page cannot scroll behind; both downloads save the PDF with the right name; preview fully visible at 1280×720 and 1440×900. |

## Stage 8: Contact

| Item | Detail |
|---|---|
| Files | `src/components/Contact.tsx` |
| Change | **S/P**: desktop info list + form panel with 2-column field grid; mobile icon cards + response pill + stacked form; inputs and button restyled via `inputClass` (class strings only); success/error messages restyled. LinkedIn label → "Rashik Timalsina ↗" (approved fix). Intro text per Decision D1. |
| Protected | `FORMSPREE_ENDPOINT`, `validate`, `handleSubmit`, `status`, `errors`, `setTimeout`s, `noValidate`, `onSubmit`, every `id`/`name`/`type`/`maxLength`, `htmlFor`, error `<p>` conditions and text, `type="submit"`, `disabled`, loading/success/error branches, mailto and LinkedIn URLs. `inputClass(field)` keeps its signature and error branch. |
| Verify (no network) | Empty submit shows 3 errors; bad email shows "Invalid email"; 101-char name blocked by `maxLength`; error styling visible in both themes; keyboard Tab order; DevTools offline/blocked request shows the error state if the owner wants to test submission. **No real submission by me.** |

## Stage 9: Footer, BackToTop, cleanup

| Item | Detail |
|---|---|
| Files | `src/components/Footer.tsx`, `src/components/BackToTop.tsx`, `src/pages/Index.tsx`, `src/index.css` |
| Change | Footer per Decision D3. BackToTop: solid primary, radius 10, no glow (**P**). Remove the three `.section-alt` wrapper `<div>`s in `Index.tsx` (**S**). Delete legacy classes from `index.css` once no component uses them (grep first). |
| Protected | Footer `scrollTo` links and social links (if kept); year from `new Date()`; BackToTop `visible` logic and `scrollTop`. |
| Verify | `grep` shows no legacy class left; build; all footer links work. |

## Stage 10: Responsive and final QA

Widths 320, 375, 390, 768, 1024, 1280, 1440. Both themes. Keyboard-only pass. Reduced-motion on. Final report per CLAUDE.md §11.

## Regression checklist (run after every stage that touches the area)

| Area | Checks |
|---|---|
| Navigation | Each nav link scrolls to its section; heading not hidden under the bar; active link updates while scrolling; logo returns to top; footer links; hero buttons; Let's Connect. |
| Mobile menu | Opens/closes; link tap scrolls and closes; Hire Me opens mail and closes; no content stuck behind; works in both themes. |
| Theme toggle | Switches instantly; icon matches theme; choice kept after reload; both toggles (desktop/mobile) work. |
| Contact form | Validation messages; error styles; loading button disabled; success/error boxes styled (checked by code reading + optional owner test); field names unchanged (diff check). |
| Resume modal | Open; close by X, Escape, backdrop; inner click safe; scroll lock released after close. |
| Downloads | Hero "Download Resume" scrolls to Resume (unchanged behaviour); both PDF links download `Rashik_Timalsina_Resume.pdf`. |
| External links | GitHub, LinkedIn, mailto, project repos keep their URLs and `target`/`rel`. |
| Responsive | No horizontal scroll; no clipped content; sections grow with content; touch targets ≥ 44 px. |
| Technical | `vite build`, `tsc --noEmit`, `vitest run`; lint shows no new problems outside `components/ui`. |

## Accessibility items that need functional changes (left out unless approved)

| Item | Why it is a functional change |
|---|---|
| Escape closes the mobile menu | New event listener |
| Lock page scroll while the mobile menu is open | New effect on `document.body` |
| Focus trap in mobile menu and resume modal; return focus on close | New focus-management logic |
| One shared theme state for both toggles | Changes `useTheme` / component contract |
| No light-theme flash for dark users | Inline script in `index.html` (config) |
| Reduced motion for framer-motion animations | `MotionConfig` in `App.tsx` or `useReducedMotion` hooks |
| Nav items as real `<a href="#id">` links | Changes how navigation works |

Attribute-only improvements (`aria-expanded` and `aria-controls` on the menu button, `aria-current` on the active link, `role="dialog"` + `aria-modal` + `aria-labelledby` on the resume modal, visible focus rings) do not change behaviour. They are proposed inside Stages 2 and 7 **only if approved** (Decision D6).

## Decisions needed from the owner

- **D1 Content.** The artboard text differs from the current site. Options: (a) keep current site text, restyle only; (b) use artboard text where already approved, and confirm the rest. Items to confirm:
  - Hero role: "Java Backend Developer" (owner's choice, already decided).
  - Hero description and "Open to backend internships" / "Open to internships" pills.
  - About bio (artboard version; "contributing to open source" to be dropped as decided); facts row "Studying: BCA, Tribhuvan University" (not on the current site).
  - Stats: "2+ Years coding" and "30+ GitHub repos" only (decided 2026-12-06).
  - "A few things I love" pills: not in artboard. Drop?
  - Skills: add "Spring Security"? Backend group first?
  - Projects: artboard descriptions, tags and tech differ (RTStore JWT vs Stripe, Expense Tracker PostgreSQL vs MySQL, Chat "WebSockets"). Which are true?
  - Section subtitles removed (Skills, Projects); Resume and Contact intro text replaced.
  - Contact message placeholder "Write your message here" vs current.
- **D2 Hero down-arrow.** Not in the artboard, but you added it yourself (commit `7cba586`). Keep it (restyled, no endless bounce) or remove?
- **D3 Footer.** Artboard: copyright + location only. Current: also nav links and social icons. Follow the artboard (removes working links) or keep links restyled?
- **D4 Repo links.** `chat-api` → `chat-application`? `RTportfolio` is private: make it public, or hide that card's Code link?
- **D5 Entrance animations.** Keep small framer-motion fade-ins (restyled, shorter), or remove them for a calmer page?
- **D6** Include the attribute-only accessibility fixes listed above?
- **D7** `index.html` title/description/share image: leave for now (out of scope) or update later as a separate content change?
