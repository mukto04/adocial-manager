# Antigravity Workflow: Dark Mode, Top 20 Languages, Responsive & Audits

Track progress in `TASKS.md` at your project root so Antigravity can resume cleanly after any token limit or session reset.

---

## Top 20 Website Languages (W3Techs, December 2026)

Configure these 20 locales. Note that **Persian (`fa`)** and **Arabic (`ar`)** are **RTL (Right-to-Left)**:

| # | Language | Code | Direction | Web Share |
| :--- | :--- | :--- | :--- | :--- |
| 1 | English | `en` | LTR | 49.5% |
| 2 | Spanish | `es` | LTR | 6.1% |
| 3 | German | `de` | LTR | 5.9% |
| 4 | Japanese | `ja` | LTR | 4.8% |
| 5 | French | `fr` | LTR | 4.6% |
| 6 | Portuguese | `pt` | LTR | 4.2% |
| 7 | Russian | `ru` | LTR | 3.4% |
| 8 | Italian | `it` | LTR | 2.7% |
| 9 | Dutch | `nl` | LTR | 2.1% |
| 10 | Polish | `pl` | LTR | 1.8% |
| 11 | Turkish | `tr` | LTR | 1.6% |
| 12 | Indonesian | `id` | LTR | 1.3% |
| 13 | Chinese | `zh` | LTR | 1.2% |
| 14 | Persian | `fa` | **RTL** | 1.0% |
| 15 | Czech | `cs` | LTR | 0.9% |
| 16 | Vietnamese | `vi` | LTR | 0.9% |
| 17 | Korean | `ko` | LTR | 0.9% |
| 18 | Arabic | `ar` | **RTL** | 0.7% |
| 19 | Ukrainian | `uk` | LTR | 0.6% |
| 20 | Hungarian | `hu` | LTR | 0.6% |

*(Source: W3Techs, 15 December 2026)*

---

## Step 0: Create the Master Task Tracker (`TASKS.md`)

Run this prompt first so Antigravity creates a checklist file on disk and maps out every screen/route in your app.

```text
Create a file named TASKS.md in the project root. First, scan the codebase to list all screens/routes/pages and put them under a "## Screens" section. Then add the following checklist sections exactly as written, marking every item `[ ]` to track progress across sessions:

## Phase 1: Dark Mode
- [ ] Audit color tokens & hardcoded light/dark colors
- [ ] Implement Dark Mode theme provider + toggle (persisted in localStorage, respects prefers-color-scheme)
- [ ] Verify contrast for blue accent elements on both clean white (light) and dark backgrounds

## Phase 2: Translation (Top 20 Web Languages)
- [ ] Set up i18n framework & language switcher (with automatic `dir="rtl"` for `ar` and `fa`)
- [ ] Extract all hardcoded UI strings into `en.json`
- [ ] Batch 1 translations: `es`, `de`, `ja`, `fr`, `pt`
- [ ] Batch 2 translations: `ru`, `it`, `nl`, `pl`, `tr`
- [ ] Batch 3 translations: `id`, `zh`, `fa` (RTL), `cs`, `vi`
- [ ] Batch 4 translations: `ko`, `ar` (RTL), `uk`, `hu`

## Phase 3: Responsive Design
- [ ] Audit and fix layout at 406px (mobile)
- [ ] Audit and fix layout at 768px (tablet)
- [ ] Audit and fix layout at 1024px–1200px (small desktop / laptop)
- [ ] Audit and fix layout at 1440px–1536px (desktop)

## Phase 4: Agent Browser Testing & Visual Audits
- [ ] Responsive test on every screen at 406px, 768px, 1024px, 1200px, 1440px, 1536px
- [ ] Word-wrap & visual break audit across all 20 languages on every screen
- [ ] RTL mode (`ar`, `fa`) layout & directional icon mirroring audit on every screen
- [ ] Dark Mode + Light Mode visual check on every screen

## Phase 5: Final Fixes & Sign-off
- [ ] Resolve all issues logged in `AUDIT_LOG.md` and re-verify in browser
```

---

## Step 1: Implement Dark Mode

```text
Read TASKS.md and start Phase 1: Dark Mode.
1. Audit the project's CSS/Tailwind/theme setup and find any hardcoded colors that won't adapt to dark mode.
2. Implement a Dark Mode toggle (Light / Dark / System) persisted in localStorage, using CSS variables or the framework's built-in dark class strategy.
3. Preserve our clean white background and blue accent palette in Light Mode, and use a cohesive dark slate/neutral surface with accessible blue accents in Dark Mode.
4. Update TASKS.md, checking off each completed item `[x]`, and briefly list any files changed.
```

---

## Step 2: Set Up i18n & Translate Into the Top 20 Languages

Split into small batches so you don't hit token limits mid-file.

### Prompt 2A — Framework & String Extraction

```text
Read TASKS.md and start Phase 2: Translation setup.
1. Install/configure an i18n solution appropriate for this stack (e.g., i18next / next-intl / vue-i18n).
2. Add a language switcher component listing all 20 languages: en, es, de, ja, fr, pt, ru, it, nl, pl, tr, id, zh, fa, cs, vi, ko, ar, uk, hu.
3. Ensure switching to `ar` or `fa` dynamically sets `document.documentElement.dir = "rtl"` and `lang`, and all other languages set `dir = "ltr"`.
4. Extract all hardcoded UI strings across every screen into `locales/en.json` and replace them with translation keys.
5. Check off the completed items in TASKS.md.
```

### Prompt 2B — Translate Batches (run once per batch)

```text
Read TASKS.md. Complete the next unchecked translation batch in Phase 2 using `locales/en.json` as the source.
Translate accurately and concisely for UI buttons/headers (avoid overly verbose strings that break layouts). Preserve all placeholders/variables like `{{name}}` or `{count}`.
Check off the completed batch in TASKS.md when done.
```

---

## Step 3: Responsive Layout Pass

```text
Read TASKS.md and complete Phase 3: Responsive Design.
Audit and fix every screen/component in `TASKS.md` so there is no horizontal overflow, clipping, overlapping, or awkward spacing at these exact breakpoints:
- 406px (mobile)
- 768px (tablet)
- 1024px to 1200px (compact laptop)
- 1440px to 1536px (desktop)
Check off each completed breakpoint in TASKS.md as you finish it.
```

---

## Step 4: Agent Browser Testing & Visual Audits

These three prompts explicitly invoke the **agent browser skill** and log bugs into `AUDIT_LOG.md` so nothing is forgotten if tokens end.

### Prompt 4A — Responsive Test (Each Screen)

```text
Read TASKS.md and start Phase 4: Responsive Test using the **agent browser skill**.
Start the dev server if it isn't running. For EVERY screen listed in TASKS.md:
1. Open the screen in the agent browser at widths: 406px, 768px, 1024px, 1200px, 1440px, and 1536px.
2. Check for horizontal scrollbars (`scrollWidth > clientWidth`), clipped text, overlapping elements, broken navbars/modals, and spacing issues (left/right padding).
3. Log any defects (screen, viewport, element, fix needed) into `AUDIT_LOG.md`.
4. Fix the defects you find, re-verify in the agent browser, and mark the item `[x]` in TASKS.md.
```

### Prompt 4B — Post-Translation Word-Wrap & Visual Break Audit (All 20 Languages)

```text
Read TASKS.md and run the Word-Wrap & Visual Break UI Audit using the **agent browser skill**.
Test EVERY screen across all 20 languages (`en`, `es`, `de`, `ja`, `fr`, `pt`, `ru`, `it`, `nl`, `pl`, `tr`, `id`, `zh`, `fa`, `cs`, `vi`, `ko`, `ar`, `uk`, `hu`)—paying special attention to long-word languages (`de`, `ru`, `hu`, `pl`, `uk`) and CJK wrapping (`ja`, `zh`, `ko`).
Check at both 406px and 1440px for:
- Buttons, tabs, badges, or nav items overflowing or wrapping awkwardly
- Headings or cards breaking grid alignment
- Text getting cut off or colliding with icons
Log findings in `AUDIT_LOG.md`, apply CSS fixes (`min-w-0`, `truncate`, `break-words`, flexible padding, etc.), re-verify in the browser, and check off the task in TASKS.md.
```

### Prompt 4C — RTL Mode (`ar` & `fa`) Icon Direction & Layout Audit

```text
Read TASKS.md and run the RTL Arabic/Persian Audit using the **agent browser skill**.
Switch the app to Arabic (`ar`) and Persian (`fa`), confirm `<html dir="rtl">`, and inspect EVERY screen at 406px and 1440px:
1. Check all directional icons (back/forward arrows, chevrons, sidebars, send/reply, progress indicators, carousels) — ensure they mirror properly in RTL (`rtl:rotate-180` or `scale-x-[-1]`). Non-directional icons (checkmarks, search, lock, phone, clocks) must NOT be flipped.
2. Replace hardcoded left/right CSS utilities (`ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left`) with logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`) where needed.
3. Verify Dark Mode + Light Mode contrast on every screen while in RTL.
Log and fix all issues in `AUDIT_LOG.md`, re-verify in the agent browser, and mark Phase 4 & 5 complete in TASKS.md.
```

---

## Universal Resume Prompt (Use Whenever Tokens End)

Copy and paste this into a fresh Antigravity session to continue seamlessly:

```text
Read `TASKS.md` and `AUDIT_LOG.md` (if it exists). Find the first unchecked `[ ]` task in `TASKS.md` and resume execution right from there.
Remember:
- Use the **agent browser skill** for all responsive, word-wrap, and RTL testing tasks.
- Update `TASKS.md` immediately after finishing each sub-task so progress is never lost.
- Keep `AUDIT_LOG.md` updated with any visual/UI bugs found and their fix status.
```