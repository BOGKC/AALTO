# MENO — Finnish Summer Hangout Agent

A dark, premium, animated web app that kills the "idk what do you wanna do?" group chat problem. Enter your crew size, budget, vibe, and location, and Claude builds a real step-by-step Finnish hangout plan with actual places, weather awareness, and cost math.

Aesthetic: dark premium + nostalgic 2000s desktop — pixel-art gaming palette crossed with Windows 95/XP floating windows and beveled chrome.

## Stack

- React (functional components + hooks), single-file app in `src/App.jsx`
- Vite dev server / bundler
- Inline styles + one injected `<style>` tag (no Tailwind/CSS modules)
- DynaPuff font, Lucide React icons
- Anthropic Claude API called directly from the browser (no backend)

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle to dist/
npm run preview  # preview the build
```

## Deploy to Vercel

The repo includes `vercel.json` (Vite framework preset, SPA rewrites). Deploy either way:

- **Dashboard:** import the repo at [vercel.com/new](https://vercel.com/new). Vercel auto-detects Vite — no config needed; build is `npm run build`, output is `dist/`.
- **CLI:** `npm i -g vercel && vercel` (then `vercel --prod`).

No environment variables are required — the Claude API key is entered client-side at runtime.

## Using the AI planner

The plan generator calls the Claude API directly from your browser. Add your key
in the planner's collapsible **Claude API Key** section (or in Settings). Get a
free key at [console.anthropic.com](https://console.anthropic.com). The key lives
in React state for the session only — nothing is persisted or sent anywhere but
Anthropic.

Model: `claude-sonnet-4-5`. The browser call includes the required
`anthropic-version` and `anthropic-dangerous-direct-browser-access` headers. If
the API is unavailable, a preloaded fallback plan loads so a demo never stalls.

## Screens

Loading → Landing → Dashboard (Plans / Activity / Discover) → Planner → Plan
output → Friends → Profile, plus API-key and Settings modals and a toast system.
