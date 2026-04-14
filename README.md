# Dashboard Simulator

Interactive React dashboard sandbox for testing and presenting common UI states: `success`, `loading`, `error`, `empty`, and `offline`.

Built to be reusable, so teams can scaffold dashboard UX quickly without rebuilding state handling and layout from scratch.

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

## Reuse In Your Dashboard

`DashboardStateSimulator` now accepts configuration props for branding, navigation, state labels/subtitles, and custom view rendering.

```tsx
import DashboardStateSimulator from "@/components/DashboardStateSimulator";
import { Activity, LayoutDashboard, Settings, Users } from "lucide-react";

export default function App() {
  return (
    <DashboardStateSimulator
      title="Operations Overview"
      branding={{ initials: "OP", name: "Ops Console", version: "v1.2" }}
      stateLabels={{ success: "Ready", loading: "Syncing" }}
      stateSubtitles={{ success: "ALL SYSTEMS NOMINAL" }}
      nav={{
        mainLabel: "Workspace",
        configLabel: "Admin",
        mainItems: [
          { icon: LayoutDashboard, label: "Home", active: true },
          { icon: Activity, label: "Metrics" },
        ],
        configItems: [
          { icon: Users, label: "Users" },
          { icon: Settings, label: "Settings" },
        ],
      }}
      views={{
        empty: ({ theme }) => <div className={theme === "light" ? "text-zinc-700" : "text-zinc-300"}>No records yet</div>,
      }}
    />
  );
}
```

### Configurable Props

- `title`: Main content header title
- `branding`: Top bar app identity (`initials`, `name`, optional `version`)
- `stateLabels`: Button labels for each UI state
- `stateSubtitles`: Header subtitle text for each UI state
- `nav`: Sidebar labels and item groups (`mainItems`, `configItems`)
- `views`: Override individual state views with custom render functions
- `initialState`: Starting state (`success`, `loading`, `error`, `empty`, `offline`)

## Multi-Page App Structure

The app now includes route-based pages for evolving this into a full developer tool:

- `/` - Overview
- `/scenario-builder` - Existing state simulator (core sandbox)
- `/data-models` - Mock schema definitions
- `/component-playground` - Component-focused testing
- `/network-simulator` - Latency/failure profile testing
- `/test-reports` - Scenario run status
- `/team-presets` - Shared scenario templates

### Shared State Workflow

`Scenario Builder`, `Team Presets`, `Test Reports`, and `Overview` now share persisted app data via local storage.

- Save a preset in `Scenario Builder` -> appears in `Team Presets` and updates `Overview`
- Log a test run in `Scenario Builder` -> appears in `Test Reports` and updates `Overview`
- Data is persisted in browser storage under `resilience-lab-store`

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