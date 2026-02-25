# CLAUDE.md — Codebase Guide for AI Assistants

## Project Overview

**未來照顧風險評估（倚寧）** — "Future Care Risk Assessment (Yi-Ning)"

A mobile-first, chat-based single-page application (SPA) designed for family caregivers in Taiwan. It guides users through a structured questionnaire about their caregiving situation, then generates a personalized risk assessment with curated resource recommendations. Built on top of Google AI Studio and deployed to Google Cloud Run.

**Primary language:** Traditional Chinese (zh-TW)
**Domain:** Long-term care (長照 / 長期照顧) support for Taiwanese families

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite 7 (ESM, `@vitejs/plugin-react`) |
| Styling | Tailwind CSS (loaded via CDN in `index.html`) |
| Icons | Font Awesome 6.4 (CDN) |
| Font | Noto Sans TC (Google Fonts CDN) |
| Deployment | Google Cloud Run (listens on `PORT` env var, defaults to `8080`) |

No testing framework, no state management library, no CSS preprocessor. Keep dependencies minimal.

---

## Repository Structure

```
/
├── index.html          # HTML shell — loads Tailwind CDN, Font Awesome, Noto Sans TC
├── index.tsx           # React entry point — mounts <App /> into #root
├── App.tsx             # Root component — owns global step state machine
├── types.ts            # TypeScript interfaces and enums (shared across all files)
├── constants.tsx       # COLORS palette + full QUESTIONS survey data
├── vite.config.ts      # Vite config — Cloud Run PORT binding, build output to dist/
├── tsconfig.json       # TypeScript config — ESNext, bundler resolution, react-jsx
├── package.json        # npm scripts: dev / build / preview
├── metadata.json       # App metadata for AI Studio
└── components/
    ├── ChatFlow.tsx     # Conversational chat UI — renders each question step by step
    ├── ResultDisplay.tsx# Results page — risk label, quadrant chart, recommendations
    └── QuadrantChart.tsx# SVG quadrant scatter plot — interactive hover/click tooltips
```

---

## Application Flow

The app follows a strict 4-step state machine managed in `App.tsx`:

```
'intro' → 'chat' → 'generating' → 'result'
```

1. **intro** — Landing page with feature highlights and a CTA button.
2. **chat** — `ChatFlow` component presents each question from `QUESTIONS` sequentially as chat bubbles. Supports three input modes: single choice, multi-choice, and free text.
3. **generating** — 2.5-second loading screen (mock delay) while a preliminary webhook fires.
4. **result** — `ResultDisplay` computes risk assessment, renders `QuadrantChart`, lists up to 4 PDF resource recommendations, and provides CTAs for LINE follow, free consultation booking (phone), and email report request.

---

## Data Model (`types.ts`)

### `QuestionType` enum
- `SINGLE_CHOICE` — one option selected, immediately advances
- `MULTI_CHOICE` — checkboxes, requires explicit confirm button
- `TEXT` — textarea free input
- `PROFILE` — same as TEXT in practice (used for name/age/gender)

### `Option`
Each option carries:
- `x` — **Difficulty** (0–100): used as the X-axis in the quadrant chart
- `y` — **Importance** (0–100): used as the Y-axis and recommendation priority score
- `fileId`, `fileName`, `fileLink` — Google Drive PDF resource linked to this choice
- `reason` — why this resource is recommended
- `highlights` — the file's key focus area

Options with `x === 0` (profile questions) are excluded from chart placement and recommendations.

### `UserAnswers`
`{ [questionId: string]: string | string[] }` — plain object stored in `App.tsx` state.

---

## Survey Questions (`constants.tsx`)

10 questions in order across 7 categories:

| ID | Category | Type | Purpose |
|---|---|---|---|
| `target_relationship` | profile | SINGLE_CHOICE | Who is being cared for |
| `q1` | physical | MULTI_CHOICE | Primary health conditions |
| `q2` | living | SINGLE_CHOICE | Living situation |
| `q3` | finance | SINGLE_CHOICE | Financial readiness |
| `q4` | labor | SINGLE_CHOICE | Family division of care duties |
| `q5` | work | SINGLE_CHOICE | Work impact from caregiving |
| `stress_problem` | stress | TEXT | Open-ended biggest concern |
| `user_name` | profile | TEXT | Name (de-identified on display) |
| `target_gender` | profile | SINGLE_CHOICE | Gender of care recipient |
| `target_birth` | profile | TEXT | Age of care recipient |

**To add/modify questions:** edit the `QUESTIONS` array in `constants.tsx`. Each question must have a unique `id`, a valid `category`, and the correct `QuestionType`.

---

## Risk Assessment Logic (`ResultDisplay.tsx`)

After collecting answers, the component:

1. **Computes chart placements** — iterates all answered options, collects those with `x > 0`, deduplicates recommendations by `fileId`.
2. **Calculates average coordinates** — `avgX` (difficulty) and `avgY` (importance) across all placed options.
3. **Assigns a risk label** based on thresholds:
   - `avgX >= 65` → **高壓挑戰・韌性防禦** (High Pressure Challenge — Resilience Defense), icon `fa-shield-halved`
   - `avgY >= 65` → **策略主導・風險預控** (Strategy-Led — Risk Pre-Control), icon `fa-chess-knight`
   - else → **溫和起步・身心平衡** (Gentle Start — Mind-Body Balance), icon `fa-heart-pulse`
4. **Sorts recommendations** by importance score (`opt.y`) descending, takes top 4.

**To adjust thresholds or labels:** modify the `if/else` block in `ResultDisplay.tsx` lines 66–78.

---

## QuadrantChart (`components/QuadrantChart.tsx`)

SVG-based scatter plot (200×200 viewBox). Coordinate mapping:
- `mapCoord(val)` → `10 + (val / 100) * 180` (maps 0–100 to 10–190 SVG units)
- Y-axis is inverted: `cy = 200 - mapCoord(p.y)`

Quadrant color coding:
- Top-right (high difficulty + high importance): `#b91c1c` (dark red — urgent)
- Top-left (low difficulty + high importance): `#ea580c` (orange)
- Bottom-right (high difficulty + low importance): `#facc15` (yellow)
- Bottom-left (low difficulty + low importance): `#86efac` (green)

Points with `x <= 0` are skipped. Tooltips appear on hover/click showing full label.

---

## Webhook Integration

Two fire-and-forget `fetch` calls to a Make.com webhook (`https://hook.eu1.make.com/...`):

1. **Preliminary** (in `App.tsx` `handleComplete`) — fires when the chat finishes; sends all answers + metadata with `stage: 'preliminary'`.
2. **Consultation** (in `ResultDisplay.tsx` `handleConsultSubmit`) — fires when a user submits their phone number; sends answers, risk assessment label, recommended file titles, chart data, and phone number.

Errors are caught and logged to console only — webhook failures are non-blocking.

**The webhook URL is hardcoded.** Do not change it without confirming the Make.com scenario is updated.

---

## Styling Conventions

- **Tailwind CSS via CDN** — no `tailwind.config.js`. All utility classes are available.
- **Custom colors** defined in `COLORS` (from `constants.tsx`):
  - `primary`: `#ecacbc` (pink)
  - `secondary`: `#a7d4e0` (blue)
  - `success`: `#9bcba6` (green)
  - `warning`: `#f3f0b8` (yellow)
  - `bg`: `#fcfcfc` (near-white)
- **Custom animation** `animate-fade-in` is defined inline in `index.html` `<style>` block — not a Tailwind class. Do not remove it.
- Use `rounded-2xl` / `rounded-3xl` for cards, `rounded-full` for pills/buttons.
- Mobile-first, `max-w-md` containers centered on desktop.

---

## Development Workflow

### Prerequisites
- Node.js (v18+ recommended)
- A Gemini API key (set as `GEMINI_API_KEY` in `.env.local`)

### Local Development
```bash
npm install
# Create .env.local with GEMINI_API_KEY=your_key_here
npm run dev
# App available at http://localhost:8080 (or PORT env var)
```

### Build & Preview
```bash
npm run build   # outputs to dist/
npm run preview # serves dist/ locally
```

### Cloud Run Deployment
The server binds to `process.env.PORT || 8080`. The Vite config (`vite.config.ts`) sets `host: '0.0.0.0'` and `strictPort: true` for both `server` and `preview` modes. Build output goes to `dist/` with no sourcemaps.

---

## Key Conventions for AI Assistants

1. **Do not add a state management library** (Redux, Zustand, etc.) — the current `useState` in `App.tsx` is intentionally simple.
2. **Do not add a CSS framework build step** — Tailwind is loaded via CDN; do not introduce `tailwind.config.js` or PostCSS.
3. **Do not add a test framework** — there are currently no tests; any new testing setup should be discussed first.
4. **Preserve Traditional Chinese text** — all user-facing strings are in zh-TW. Do not translate or simplify them.
5. **Keep the QUESTIONS array in `constants.tsx`** — this is the single source of truth for the entire survey flow and results computation.
6. **Name de-identification** — the `maskName` function in `ResultDisplay.tsx` applies a privacy mask to user names before display. Do not bypass or remove this.
7. **Webhook calls are fire-and-forget** — always wrap in `try/catch` and never block the UI on their response.
8. **`x: 0, y: 0` options are profile-only** — they are excluded from chart and recommendations; do not assign non-zero coordinates to profile question options unless intentional.
9. **Recommendation deduplication is by `fileId`** — if two options reference the same file, only the first encountered is shown.
10. **`index.html` has an `importmap`** — this is for browser-native ESM fallback and should not be confused with the Vite build pipeline. The actual entry point for Vite is `<script type="module" src="/index.tsx">`.

---

## External Resources Referenced

- **Logo image**: `https://www.ilong-termcare.com/uploads/photos/shares/articles-content/i1.png`
- **PDF resources**: Google Drive links stored in each `Option.fileLink` field
- **LINE Official Account**: `https://line.me/R/ti/p/@919zyykt`
- **Webhook**: `https://hook.eu1.make.com/cip6y87qbr4ofgy9bzpfbs4vy7anqtmv`
- **Original AI Studio app**: `https://ai.studio/apps/drive/1XtnnqSZsmmoNludP_oVreOfG0Ikg78vc`
