# TASKS — Dark Mode, i18n (Top 20), Responsive & Audits

Source workflow: `antigravity_ui_workflow_prompts.md`. Bug log: `AUDIT_LOG.md`.

## Screens

| Route | File | Notes |
| :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | Home (IntroHero, Engine, Channels, Clients, CaseStudies, Pricing, Faq, Contact…) |
| `/services` | `src/app/services/page.tsx` | ServicesHero, ServiceRows, ServicesCta |
| `/approach` | `src/app/approach/page.tsx` | PillarCarousel, ProcessSteps |
| `/results` | `src/app/results/page.tsx` | Case studies / proof |
| `/pricing` | `src/app/pricing/page.tsx` | Plans, ROI |
| `/contact` | `src/app/contact/page.tsx` | Contact form |
| `/legal` | `src/app/legal/page.tsx` | Legal text |
| `404` | `src/app/not-found.tsx` | NotFoundView |
| Global | `SiteHeader`, `SiteFooter` / `TearFooter`, `MenuPreview` | On every screen |

## Phase 1: Dark Mode
- [x] Audit color tokens & hardcoded light/dark colors
- [x] Implement Dark Mode theme provider + toggle (persisted in localStorage, respects prefers-color-scheme)
- [x] Verify contrast for blue accent elements on both clean white (light) and dark backgrounds

### Phase 1 notes
- New tokens in `globals.css`: `paper` (was hardcoded `bg-white`), `night` (always-dark bands/scrims, was `bg-ink`), `night-tint`, `brand-ink` (accent text; lifts to #8FB0FF in dark). `.dark` block overrides all tokens.
- Codemod over 60 `.tsx` files: `bg-white`→`bg-paper`, `bg-ink`→`bg-night`, `text-brand-strong|deep`→`text-brand-ink`, `text-brand-tint`→`text-night-tint`.
- Added: `src/lib/theme.ts` (no-flash head script), `src/components/providers/ThemeProvider.tsx`, `src/components/layout/ThemeToggle.tsx` (Light → Dark → System, in header bar).
- Theme-aware: hero mesh shader, tear-footer paper, audit globe, CaseStudies punch-hole, `.art-well` for white-background illustrations.
- Contrast (measured): light brand-ink on white 8.12 · dark brand-ink on page 8.95 / paper 7.85 / tint 6.43 · dark accent-large 6.87 · white on brand 5.35 / brand-strong 8.12 · brand fill vs dark page 3.57 (non-text).

## Phase 2: Translation (Top 20 Web Languages)
- [x] Set up i18n framework & language switcher (with automatic `dir="rtl"` for `ar` and `fa`)
- [x] Extract all hardcoded UI strings into `en.json` (`messages/en.json`: 20 meta · 152 ui · 721 data strings)
- [x] Batch 1 translations: `es`, `de`, `ja`, `fr`, `pt`
- [x] Batch 2 translations: `ru`, `it`, `nl`, `pl`, `tr`
- [x] Batch 3 translations: `id`, `zh`, `fa` (RTL), `cs`, `vi`
- [x] Batch 4 translations: `ko`, `ar` (RTL), `uk`, `hu`

### Phase 2 notes
- next-intl v4, URL-based: `/pricing` (en, unprefixed) · `/de/pricing` · `/ar/pricing`. `localePrefix: "as-needed"`; middleware detects cookie/Accept-Language.
- Routes moved to `src/app/[locale]/`; `<html lang dir>` set server-side (`dir="rtl"` for `ar`, `fa`). hreflang alternates via `src/i18n/metadata.ts`.
- Messages: `messages/<locale>.json` with namespaces `meta` (page titles), `ui` (component strings), `data` (site copy auto-extracted from `src/data/siteData.ts`).
  - After editing siteData copy: `node scripts/extract-site-strings.mjs`. UI fragments in `messages/ui/*.json` → `node scripts/merge-ui-messages.mjs`.
  - Missing keys / missing locale files fall back to English (`src/i18n/request.ts`).
- Components read copy via `useSiteData()` (`src/i18n/site-data.ts`) and `useTranslations("ui.<Component>")`.
- Language switcher: `src/components/layout/LanguageSwitcher.tsx`, in the footer bottom row next to the copyright.
- Validate translations: `node scripts/check-messages.mjs` (all 19 locales: ok, 893 strings, 0 problems).
- Contact-form option `value`s stay English in every locale (they are submitted data); only `label`s are translated.
- `ui.StatementReveal.accentWords`: space-separated tokens from that locale's `data.HERO.copy`; for `ja`/`zh` they are phrases (see `src/lib/words.ts`).

## Phase 3: Responsive Design
- [x] Audit and fix layout at 406px (mobile)
- [x] Audit and fix layout at 768px (tablet)
- [x] Audit and fix layout at 1024px–1200px (small desktop / laptop)
- [x] Audit and fix layout at 1440px–1536px (desktop)

### Phase 3 notes
- Fixed missing Tailwind class separator in `IntroHero.tsx` (`mt-4max-w-[360px]` -> `mt-4 max-w-[360px]`) restoring mobile heading max-width & spacing.
- Adjusted `PricingSection.tsx` card padding (`p-6 md:p-7 xl:p-10`) so `768px` tablet cards retain comfortable inner line width.
- Fixed `PillarCarousel.tsx` pill SVG pointer beak path (`M0 0 Q14 0 29 5 L29 29 L5 29 Q0 14 0 0 Z`) eliminating the crescent gap inside the beak, and switched card overhanging margin/offset to logical utilities (`lg:-me-[84px]`, `-start-[5px]`).
- Rendered subpage top `SplitHeading` (`as="h1"`) and `NotFoundView` hero content immediately in SSR without `whileInView` `opacity: 0` paint delay.

## Phase 4: Agent Browser Testing & Visual Audits
- [x] Responsive test on every screen at 406px, 768px, 1024px, 1200px, 1440px, 1536px
- [x] Word-wrap & visual break audit across all 20 languages on every screen
- [x] RTL mode (`ar`, `fa`) layout & directional icon mirroring audit on every screen
- [x] Dark Mode + Light Mode visual check on every screen

## Phase 5: Final Fixes & Sign-off
- [x] Resolve all issues logged in `AUDIT_LOG.md` and re-verify in browser
