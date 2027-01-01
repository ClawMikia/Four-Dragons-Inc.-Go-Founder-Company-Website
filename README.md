# Four Dragons Inc. Go (演劇)

> A dragon-gaming entertainment empire founding document built on **Atatakasa (温かさ)** — warmth, dignity, and creator-first culture. Based in Tokyo, Japan, with decentralized roots worldwide.

A single-page, fully responsive static site. There is no build step, no framework, and no `npm install`: open `index.html` in any modern browser and it runs.

## Pre-launch update

The company is planned, not yet operating. `update.js` and `update.css` add the offer cards, roadmap and "Work With Us" section, and override older wording from `script.js` (EN and Japanese). Where the notes below differ, this section is current.

- Set `CONTACT_EMAIL` and `SOCIAL_LINKS` at the top of `update.js`. Until then the page shows "Contact details coming soon".
- Edit the `OFFERS` list in `update.js` to add, remove or reorder offers.
- After publishing, set `og:image` in `index.html` to the full https:// address of the image.

## Highlights

- **12 content sections**, from the hero and product categories through the constitution, culture, Atatakasa Aikido, creative philosophy, and the family organization tree.
- **Bilingual English / Japanese** — most visible UI copy is driven by a translation catalog in `script.js`.
- **Repositionable navigation** — top, left, or right sidebar, persisted per browser.
- **Light / dark themes** with system-preference fallback, persisted per browser.
- **Accessible-by-default** semantic markup, ARIA states, visible focus rings, skip link, and `prefers-reduced-motion` support.
- **Organization chart** with color-coded roles and hover tooltips.
- **Zero build tooling**: plain HTML5, CSS3, and vanilla JavaScript.

## Contents

1. [Overview](#overview)
2. [Tech stack](#tech-stack)
3. [Project structure](#project-structure)
4. [Run it](#run-it)
5. [Content sections](#content-sections)
6. [Navigation and interactions](#navigation-and-interactions)
7. [State and persistence](#state-and-persistence)
8. [Internationalization](#internationalization)
9. [Design system](#design-system)
10. [Customizing](#customizing)
11. [Notes and browser support](#notes-and-browser-support)

## Overview

The site is the public front page for Four Dragons Inc. Go, a concept entertainment company. It presents the company's creative output categories, content standards, founder vision, core values, constitution, culture, a weekend Aikido program called Atatakasa, a "no deadlines" creative philosophy, and an illustrative family org chart.

It is intentionally **static**: all content lives in `index.html`, all visual rules live in `style.css`, and all behavior plus the i18n catalog live in `script.js`. There is no backend, database, API, authentication, or analytics.

The stated audience policy is part of the content: creations are designed for minors (children through teenagers) and are delivered through television and television-connected platforms only. Personal gadgets, mobile devices, or handheld screens by minors are not permitted for Four Dragons content. This is a content/positioning policy, not a technical enforcement mechanism.

## Tech stack

| Layer | Technology | Notes |
|---|---|---|
| Markup | HTML5 | Semantic `<nav>`, `<main>`, `<section>`, `<article>`, `<ol>`, etc. |
| Styling | CSS3 | Custom properties, themes via `data-theme`, layout via `data-nav`, gradients, `border-image`, scroll-snapping nav links, responsive grids |
| Behavior | Vanilla JavaScript (ES2015+) | IIFE, `localStorage`, `matchMedia`, `IntersectionObserver`, `classList`, `dataset` |
| Build | None | No bundler, transpiler, preprocessor, or package manifest |
| Fonts | Cinzel from Google Fonts | Optional external request; serif fallbacks are included |
| Images | Local PNGs in `assets/` | Emblem, logo, and favicons |

The only external resource is the Google Fonts stylesheet. If it is unavailable, the page still renders using the fallback font stack.

## Project structure

```
Four-Dragons-Inc.-Go-Founder-Company-Website/
├── index.html        # all page markup and content (12 sections)
├── style.css         # design tokens, themes, layout, components, responsiveness
├── script.js         # interactivity, theme/nav/language state, i18n catalog, org tooltips
└── assets/
    ├── app_icon.png          # emblem used in hero, nav, and footer
    ├── company_logo.png      # dragon-head logo used for favicons
    ├── apple-touch-icon.png  # iOS home-screen icon
    ├── favicon-32.png        # 32px favicon
    ├── favicon-192.png       # 192px Android favicon
    └── favicon-512.png       # 512px Android favicon
```

`index.html` is about 840 lines, `style.css` about 780, and `script.js` about 770. The site has no manifests, service workers, or additional runtime files.

## Run it

### Option A — open directly

Double-click `index.html`, or open it from your browser. This works because the page uses no ES modules, `fetch`, or other file://-restricted features.

Note: `localStorage` behavior on `file://` can vary by browser. If you need guaranteed persistence of theme/nav/language, use one of the options below.

### Option B — local server

Any static file server works:

```bash
# Python 3
python -m http.server 8000

# PHP
php -S localhost:8000

# Node.js (no project dependency required; npx downloads the CLI)
npx serve .
```

Then open `http://localhost:8000`.

### Deployment

Because the site is plain static files, it can be hosted on any static host: GitHub Pages, Netlify, Vercel, Cloudflare Pages, or even a standard web server. Upload the contents of the project root (`index.html`, `style.css`, `script.js`, and `assets/`). No build or publish step is required.

For GitHub Pages, push the repo to a repository, enable Pages from the repository settings, and serve the root branch (for example `main`/`/`).

## Content sections

The page has twelve anchored sections, in navigation order:

| # | Anchor | Purpose |
|---|---|---|
| 00 | **Home / Hero** | Full-viewport hero with animated glow, pulsing emblem, Tokyo tagline, founder name, and primary/secondary CTAs. |
| 01 | **Founder Vision** | The founder's quote; a three-card triad (Vision / Mission / Motto); two mindset blocks on leadership ("They don't work for me. I work for them." and the Founder-as-student creed). |
| 02 | **The Four Pillars** | Four numbered cards: Champion the Mission, Be a Host, Embrace the Adventure, Be a Cereal Entrepreneur — each with a gradient hover overlay. |
| 03 | **Constitution** | Ten non-negotiable articles with vertical "Art. N" labels — dignity, character over skill, zero corruption, company improves lives, everyone a creator, no layoffs for financials, leave to chase dreams, equal treatment, no forced participation, continuous learning. |
| 04 | **Our Family** | A horizontal, scrollable **organization tree** of the Four Dragons family — Founder → 5 Co-Founders → 10 VPs → 10 domain Senpai (Leads) → Creators & Testers, plus 6 distributed support roles (Janitor, Cook, Guard, Maintenance, Accountant, Driver). Roles are color-coded and each card reveals a **hover tooltip** describing its role. This is followed by three "Family Rules": no "ma'am"/"sir", no "staff"/"employees", equal by birthright. |
| 05 | **Culture** | A chip-list of 14 values; a "We Reject" block with a 20-item struck-through reject list; reframe paragraphs; a politics/company-culture block; and a zero-tolerance statement. |
| 06 | **Welcoming Hire** | The three-step hiring process (resume, informal hello, no skill assessments), the heart-and-passion quote, hiring standards (welcome and never-reject lists), one conduct standard for every hiring manager, and the rejection scripts never used. |
| 07 | **Our Creations** | A 23-item list of product categories (games, cartoons, anime, educational/art/music/dance theater, orchestras, choirs, science docs, family game shows, animated shorts, language shows), plus an audience note (minors only; TV/connected platforms only; no handheld/mobile gadgets for children). |
| 08 | **Content Standards** | The line never crossed (brutal/gory, horror, mature, negativity, profanity, sexual content, substance abuse, discrimination, manipulation — each struck through) and the positive "instead" list (Friendly & Welcoming, Inspirational & Hopeful, Positive & Joyful, Kind & Compassionate, Courageous & Adventurous). |
| 09 | **Creative Philosophy** | "No deadlines. Just great work" — the Leonardo da Vinci / Mona Lisa 16-year proof, with supporting quotes and prose. |
| 10 | **Hajime** | Company extracurricular activities: five activity cards (team sports, social events, volunteer work, wellness programs, interest clubs) and three reasons they matter. |
| 11 | **Atatakasa Aikido** | Warmth philosophy; a triad (Purpose / Weekend Activities / Philosophy); a radical-inclusivity & open-sensei policy block; and the "Weekend Ukemi" healing protocol (Chairman as receiver/reversing power dynamics). |

A centered footer carries the emblem, the Tokyo + decentralized line, the founder attribution, and a live copyright year.

## Navigation and interactions

The primary navigation is **repositionable** and persists in `localStorage`:

- **Top** — horizontal bar below the mobile bar (desktop default).
- **Left** — fixed sidebar on the left; `main` is pushed right.
- **Right** — fixed sidebar on the right; nav links read right-to-left.

Below 960px the nav becomes a **drawer** (burger menu) regardless of the chosen position. Opening it slides the nav in, dims the stage with a **scrim** overlay, and shows a close (✕) button. The drawer closes on: close button, scrim click, the **Escape** key, an in-page link click, or a viewport resize back above 960px. `aria-expanded` stays in sync.

**Nav links are numbered** 00–11 and double as a scroll index. An `IntersectionObserver` scroll-spy highlights the active section in real time (`rootMargin: -45% 0px -50% 0px`, `threshold: 0`).

At the foot of the nav live three live settings:

1. **Theme** — Dark / Light segmented radio group.
2. **Navbar position** — Top / Left / Right segmented radio group.
3. **Language** — EN / 日本語 toggle switch.

A mobile top bar mirrors a quick **theme toggle** and brand link for narrow screens.

Other behavior:

- **Org tooltips** — for every `.org-card` with a role class, a `.org-tooltip` is injected with the role's title + description; it reveals on hover. Tooltips use a small English-only description map, so they are not localized even when the page language is Japanese.
- **Right-click guard** — a `contextmenu` listener prevents the browser context menu site-wide.
- **Footer year** — `#year` is set to `new Date().getFullYear()` at load.
- **Reduced motion** — CSS collapses animation/transition durations and switches smooth scrolling to auto when `prefers-reduced-motion: reduce` is set.

## State and persistence

Preferences are stored under the `fourDragons.*` keys in `localStorage`:

| Key | Values | Default | Purpose |
|---|---|---|---|
| `fourDragons.theme` | `dark` / `light` | System preference (`light` if `prefers-color-scheme: light`, otherwise `dark`) | Color theme on `<html data-theme>` |
| `fourDragons.navPosition` | `top` / `left` / `right` | `top` | Nav layout on `<html data-nav>` |
| `fourDragons.language` | `en` / `ja` | `en` | Page language on `<html data-lang>` |

Storage access is wrapped in `try/catch`, so the site still works when storage is unavailable (for example, some private-browsing modes); preferences simply will not persist across visits.

## Internationalization

`script.js` contains a `translations` object with `en` and `ja` dictionaries. At load and on toggle, every element with a `data-i18n-key` attribute is replaced using the matching catalog entry. Elements are updated with `innerHTML`, so translation values may include simple markup such as `<em>` and `<strong>`; keep them trusted/static content.

To add or change a visible string:

1. Add a `data-i18n-key="someKey"` attribute to the element in `index.html` (or reuse an existing key).
2. Add `someKey` to both `translations.en` and `translations.ja` in `script.js`.
3. Elements with an empty hardcoded body are populated from the catalog; if a key is missing, the element is left unchanged, so keeping both languages in sync avoids empty labels.

The catalog covers navigation labels, theme/nav/language labels and options, the hero, all content sections (including Welcoming Hire and Hajime), the four pillars, all ten constitution articles, culture chips/rejects/reframes, the Aikido program, the da Vinci philosophy, the footer, the entire organization tree, and the three family rules.

Two notes:

- Reserved product entries `prod1`–`prod6` (category, title, tagline, and status labels) exist in the catalog but are not rendered anywhere; the visible creations list is the 23-item category list.
- The org-card tooltips use hardcoded English descriptions and are not part of the i18n catalog.

## Design system

### Tokens (`:root` in `style.css`)

```
--dragon-blue        #0703fc   --dragon-red       #fc0303
--dragon-blue-soft    rgba(7,3,252,.16)   --dragon-red-soft    rgba(252,3,3,.16)
--dragon-blue-glow    rgba(7,3,252,.55)   --dragon-red-glow    rgba(252,3,3,.55)
--font-display  'Cinzel', serif
--font-body     'Cinzel', 'Hiragino Mincho ProN', 'Yu Mincho', serif
--radius-s 8px   --radius-m 16px   --radius-l 28px
--nav-w 288px    --mobile-bar-h 60px
--ease cubic-bezier(.22,1,.36,1)
```

Per-theme variables are set on `html[data-theme="dark|light"]`: `--bg`, `--bg-alt`, `--surface`, `--surface-2`, `--border`, `--text`, `--text-muted`, `--text-faint`, `--shadow`.

### Colors

Accents are restricted to the two brand colors. Everything else is neutral black/white. Cards use `--surface` / `--surface-2`; rejected items are struck through in `--dragon-red`; positive chips use `--dragon-blue`. Role cards are tinted by type: founders/co-founders blue, VPs red, creators green (`#00c853`), testers purple (`#aa00ff`), and support roles muted with a dashed border.

### Responsive breakpoints

| Width | Effect |
|---|---|
| ≥ 960px | Top bar nav layout; `main` flush. |
| < 960px | Navbar becomes a drawer; mobile top bar and scrim appear; `main` margin reset. |
| < 860px | `.triad`, `.pillars`, and `.family-rules` collapse to one column; `.org-tree` is pinned to `min-width: 1800px` for horizontal scrolling. |
| < 520px | Body font drops to 16.5px; hero padding and emblem shrink. |

### Typography

- **Cinzel** (Google Fonts) for display and body.
- Headings use the gradient `background-clip: text` treatment (blue→red / blue→text→red).
- Body text is warm serif via the `Hiragino Mincho` / `Yu Mincho` fallback stack for Japanese friendliness.

### Accessibility

- Semantic HTML (`<nav>`, `<main>`, `<section>`, `<article>`).
- ARIA throughout: `aria-label`, `aria-expanded`, `aria-controls`, `role="radiogroup"`, `role="radio"`, `aria-checked`, `role="switch"` on the language toggle.
- Visible `:focus-visible` ring in dragon-blue.
- `prefers-reduced-motion` honored — smooth scroll disabled and all animation/transition durations collapsed.
- Skip link to `#main`.

### Key components

- **Hero** — `.hero` full-viewport flex centering; `.hero-glow` radial gradients with a slow `drift` animation; `.hero-emblem` with a dual blue/red `emblemPulse` box-shadow; `.eyebrow`; gradient-text `h1`; `.hero-founder`; `.hero-actions` with primary/ghost buttons.
- **Buttons** — `.btn` pills; `.btn-primary` (gradient + glow); `.btn-ghost` (transparent, red border on hover).
- **Statements** — `.statement` blockquotes with a blue left border; `.statement.small` for footnotes.
- **Triads & pillars** — `.triad` / `.pillars` grids; `.triad-card` and `.pillar` cards with hover border shift; pillars carry a numbered `.pillar-index` and a `::before` gradient overlay.
- **Constitution** — `.articles` ordered list with a CSS counter; each `li` gets a vertical **"Art. N"** label via `::before` (`writing-mode: vertical-rl`).
- **Chips/lists** — `.chip-list`; `.limitations-list` / `.reject-list` struck-through tags; `.standards-list` positive chips; `.reframe` paragraphs; `.reject-block` shaded callouts.
- **Organization chart** — `.org-chart` with a gradient `border-image`, horizontal scroll, custom scrollbar; `.org-tree` connector lines; `.org-card` variants; `.org-tooltip` scale-in on hover.
- **Family rules** — `.family-rules` 3-up grid of `.rule-card`s with hover lift.
- **Utility** — `.skip-link` that slides down on focus; dragon-blue `:focus-visible` outline; reduced-motion handling.

## Customizing

- **Brand colors** — edit `--dragon-blue` / `--dragon-red` in `style.css` (`:root`). The `-soft` and `-glow` variants are separate tokens and should be updated together if you change the base hues.
- **Fonts** — the Google Fonts link is in `index.html`; the families are wired through `--font-display` and `--font-body` in `style.css`.
- **Defaults** — the initial theme, nav position, and language are set in `script.js` at startup (`savedTheme || (systemPrefersLight ? 'light' : 'dark')`, `savedNav || 'top'`, `savedLanguage || 'en'`). Change those fallbacks there.
- **Add a section** — add a `<section id="...">` in `index.html`, add a nav `<li>` pointing to it, and add translation keys. The scroll-spy picks it up automatically because it observes every nav link's target.
- **Add an org card** — add a `.org-card` with one of the role classes (`founder`, `cofounder`, `vp`, `senpai`, `support`, `creator`, `tester`) and i18n keys for name/title. The tooltip is injected automatically.
- **Add a language** — extend the `translations` object and the toggle markup/logic; the current UI is a two-state EN/JA switch, so a third language requires adding another option and updating the toggle behavior.

## Notes and browser support

- The site is intentionally **TV/connected-platform oriented** as a content policy: Four Dragons content is delivered to minors via television only — handheld/mobile use by minors is out of scope. This is not enforced by code.
- The organization tree is illustrative of the current family structure; roles are color-coded and described via tooltips.
- Content is bilingual (English / Japanese); the language toggle persists across visits when storage is available.
- No cookies or analytics; the only external resource is the optional Google Fonts stylesheet (and the font files it serves).
- Targets modern evergreen browsers (current Chrome, Edge, Firefox, and Safari). It uses CSS custom properties, `IntersectionObserver`, `matchMedia`, `localStorage`, and `color-mix()` (with a solid fallback background for the mobile bar). Very old browsers may render without some enhanced effects but the content remains readable.
- The right-click guard is intentional site behavior; it does not disable keyboard or text-selection workflows beyond the context menu.
