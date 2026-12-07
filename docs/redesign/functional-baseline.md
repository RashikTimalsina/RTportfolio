# Functional Baseline

Recorded 2026-12-07 on branch `redesign-site` (HEAD `6b0fe05`, same as `main`), before any redesign code.
Approved by the project owner as the working baseline.

## Stack

- React 18 + TypeScript, Vite 5, Tailwind CSS 3, shadcn/ui, framer-motion, lucide-react.
- Package manager: npm (`package-lock.json`).
- No backend in this repo. The only external integration is Formspree.
- No environment files.

## Routes

| Path | Component | Behaviour |
|---|---|---|
| `/` | `src/pages/Index.tsx` | One-page portfolio. Shows a fake 0.8 s loader first. |
| `*` | `src/pages/NotFound.tsx` | 404 page. Logs the path with `console.error`. Link back to `/`. |

## In-page navigation

Section ids: `home`, `about`, `skills`, `projects`, `resume`, `contact`.

- Navbar, Hero and Footer scroll with `document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })`.
- Navbar highlights the active link with one `IntersectionObserver` per section, `rootMargin: "-40% 0px -55% 0px"`.
- Navbar background changes after `window.scrollY > 20`.
- Hero down-arrow hides after 80 % of the hero height has been scrolled.
- BackToTop button appears after `window.scrollY > 300`, scrolls smoothly to top.

## Interactive components

| Component | Behaviour that must keep working |
|---|---|
| `Navbar.tsx` | `scrolled`, `open`, `active` state; scroll listener; observers; `scrollTo` closes the mobile menu; `links` array; `HIRE_ME_HREF` mailto in a new tab; mobile menu Hire Me closes the menu; aria-labels "Home", "Toggle menu". |
| `ThemeToggle.tsx` + `hooks/useTheme.ts` | Reads/writes `localStorage.theme`; toggles `dark` class on `<html>`; default light; aria-label switches. |
| `Hero.tsx` | Typewriter cycles 4 roles; "View My Work" → `#projects`; "Download Resume" → scrolls to `#resume` (does not download); social links (mailto `_self`, others `_blank`); down arrow → `#about`. |
| `Resume.tsx` | Modal opens with "View Resume"; closes on Escape, backdrop click and close button; inner click does not close; page scroll locked while open; image `onError` → placeholder card; downloads use `/resume.pdf` with `download="Rashik_Timalsina_Resume.pdf"`. |
| `Contact.tsx` | See below. |
| `Footer.tsx` | 4 scroll links, 3 external social links, current year. |
| `BackToTop.tsx` | As above. |

## Contact form (Formspree)

- Endpoint: `https://formspree.io/f/xzzevwwo`, `POST`, body `FormData`, header `Accept: application/json`.
- `noValidate` on the form; validation is custom:
  - name: required, ≤ 100 chars ("Name is required", "Name too long")
  - email: required, matches `^[^\s@]+@[^\s@]+\.[^\s@]+$` ("Email is required", "Invalid email")
  - message: required, ≤ 1000 chars ("Message is required", "Message too long (max 1000 chars)")
  - subject: optional
- States: `idle → loading → success | error`; success resets the form; both return to `idle` after 5 s.
- Submit button disabled while loading; shows spinner + "Sending...".
- Field `name` attributes (`name`, `email`, `subject`, `message`) decide what Formspree receives.
- **Never send test messages to Formspree.**

## Data sources

All content is hard-coded in components (`About` stats, `Skills` groups, `Projects` list). No data fetching besides Formspree.
Static files: `public/about.jpg`, `public/resume.pdf`, `public/resume-preview.png`.

## Loading and error states

- Fake page loader (0.8 s) in `Index.tsx`.
- Contact `loading / success / error`.
- Resume image fallback (`PlaceholderCard`).

## Unused code (report only, not to be removed)

`components/NavLink.tsx`, `hooks/use-mobile.tsx`, most of `components/ui/*`, `react-scroll`, react-query hooks.

## Baseline checks

| Check | Result |
|---|---|
| `vite build` | Pass (CSS 75.3 KB, JS 481.5 KB / 151 KB gzip). Warning: browserslist data 18 months old. |
| `vitest run` | 1/1 pass. Placeholder test only; no component tests exist. |
| `tsc -p tsconfig.app.json --noEmit` | 0 errors (`strict: false`). |
| `eslint .` | 2 errors, 7 warnings, all in `src/components/ui/*` (pre-existing shadcn code). |

A passing build and test run do not prove that behaviour is unchanged. Each stage needs a manual browser check.

## Known existing issues (not fixed by the redesign unless approved)

- Two `ThemeToggle` instances each own separate `useTheme` state.
- Dark-mode users see a flash of the light theme on load.
- Mobile menu button has no `aria-expanded`; Resume modal has no `role="dialog"` or focus trap.
- No reduced-motion support.
- `index.html` title/description still say "Full Stack Developer … Node.js"; share image is Lovable's.
- Contact LinkedIn label `/in/rashiktimalsina` does not match the real URL.
- `chat-api` repo was renamed to `chat-application`; `RTportfolio` repo is private.
