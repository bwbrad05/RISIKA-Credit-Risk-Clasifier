# RISIKA: Credit Risk Expert System

An educational, **frontend-only** credit-risk expert system. Enter a banking
profile and the app classifies it as **low / medium / high** risk using a
transparent rule engine, then explains *exactly* why — no backend, no database,
no network calls. Built with **React + TypeScript + Vite + Tailwind CSS v4**.

> Educational simulator, not financial advice. Everything runs in the browser.

## Quick start

```bash
npm install
npm run dev      # local dev server
npm run build    # typecheck (tsc) + production build to dist/
npm run preview  # serve the production build
npm run typecheck
```

## Where the rules come from

The engine is a faithful TypeScript port of a Python `experta` expert system
(the original `engine/` package and `ml/model_wrapper.py` preprocessing). The
logic, thresholds, salience ordering and 3×3 decision matrix match the source.
It reproduces the source's own test fixtures exactly:

| Fixture            | Result | Rule fired |
| ------------------ | ------ | ---------- |
| `low_risk.json`    | low    | rule #8    |
| `medium_risk.json` | medium | rule #5    |
| `high_risk.json`   | high   | rule #1    |

Two dimensions are scored independently, then combined:

- **Profile risk**: SLIK collectibility (Kol-1→Kol-5), late payments, fraud/blacklist.
- **Financial stress**: active loans, credit utilisation, debt-to-income.

The 0–100 gauge score is a transparent visualization layer; the categorical
classification from the rules is always authoritative, and the score is anchored
to the rule's band so the needle never contradicts the badge.

## Architecture

```
src/
├── types/            # domain types (ClientPayload, AssessmentResult, …)
├── engine/           # the expert system, pure, framework-free, fully typed
│   ├── rules.config.ts   # every threshold / SLIK map / weight (edit here)
│   ├── facts.ts          # derived features (utilisation, DTI, blacklist)
│   ├── profile.ts        # profile-risk rules
│   ├── financial.ts      # financial-stress rules
│   ├── decision.ts       # decision matrix + transparent score
│   ├── factors.ts        # explainability + recommendations
│   └── index.ts          # assess() orchestrator
├── data/presets.ts   # example profiles (from the source test fixtures)
├── constants/        # static copy + formatters (IDR, %)
├── hooks/            # useCountUp, useReveal, useTheme
├── components/
│   ├── ui/           # Gauge, RiskBadge, Range, Segmented, NumberStepper, Toggle
│   ├── layout/       # Nav, Footer
│   └── sections/     # Hero, TrustStrip, HowItWorks, Factors, Simulator, ResultPanel, Learn
├── styles/global.css
├── App.tsx           # single source of truth: payload → useMemo(assess) → views
└── main.tsx
```

The engine has **zero React/DOM dependencies**, you can import `assess()` from
`@/engine` anywhere (a Node script, a test, a future API). State lives in one
place (`App.tsx`); the hero gauge and the simulator panel both render from the
same `assess(payload)` result, so they always agree.

## Styling

Tailwind CSS v4 via the `@tailwindcss/vite` plugin. The design tokens live as CSS
custom properties that flip on `[data-theme]`, and `@theme inline` in
`src/styles/global.css` maps them to Tailwind utilities (`bg-panel`, `text-muted`,
`font-mono`, `rounded-card`, …), so the utility classes re-theme automatically
when you toggle dark/light. A small `@layer components` block holds the few things
Tailwind shouldn't do inline (range-input internals, the gauge needle transition,
the ambient background, stateful `aria-pressed` styles, keyframes).

## Tuning the knowledge base

All rule thresholds live in `src/engine/rules.config.ts` (e.g. the utilisation
cut-offs, the SLIK→history map, the decision matrix). Change a value there and
the whole UI updates, no engine logic to touch.
