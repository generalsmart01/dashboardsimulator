# Dashboard Simulator

Interactive React dashboard sandbox for testing and presenting common UI states: `success`, `loading`, `error`, `empty`, and `offline`.

## Highlights

- Simulate core dashboard states with one-click controls in the top bar
- Animated transitions between views using `framer-motion`
- Light and dark theme toggle with persisted preference in `localStorage`
- Responsive layout with desktop sidebar and mobile drawer behavior
- Connection status toast feedback when entering/leaving offline mode

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Framer Motion
- Lucide React icons

## Getting Started

### Prerequisites

- Node.js 20+ recommended
- npm

### Install

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Then open the local URL shown by Vite (typically `http://localhost:5173`).

## Available Scripts

- `npm run dev` - Start Vite in development mode
- `npm run build` - Type-check and create production build
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint

## Project Structure

```text
src/
  components/
    DashboardStateSimulator.tsx   # main simulator shell
    ui/                            # reusable UI pieces (top bar, sidebar, cards, table)
  utils/
    views.tsx                      # state-specific screens (success/loading/error/empty/offline)
  lib/
    types.ts                       # shared state and data types
    constants.ts                   # UI constants such as state button metadata
  App.tsx                          # app entry component
```

## Notes

- Path alias `@` resolves to `src` (configured in `vite.config.ts`)
- Theme is stored under `dashboard-theme` in browser `localStorage`