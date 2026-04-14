import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import type { TeamPreset, TestRun, UIState } from "./types";

const STORAGE_KEY = "resilience-lab-store";

type LabStore = {
  presets: TeamPreset[];
  runs: TestRun[];
  builderDraft: { name: string; owner: string; states: UIState[] } | null;
  addPreset: (input: { name: string; owner: string; states: UIState[] }) => TeamPreset;
  addRun: (input: { suite: string; result: "pass" | "fail" }) => TestRun;
  loadPresetIntoBuilder: (presetId: string) => void;
  clearBuilderDraft: () => void;
};

const defaultPresets: TeamPreset[] = [
  {
    id: "preset-payments-api-outage",
    name: "Payments API outage",
    owner: "Platform Team",
    states: ["error", "loading", "offline"],
    createdAt: "2026-04-12T09:00:00.000Z",
  },
  {
    id: "preset-fresh-tenant-onboarding",
    name: "Fresh tenant onboarding",
    owner: "Growth Team",
    states: ["empty", "success"],
    createdAt: "2026-04-11T14:30:00.000Z",
  },
  {
    id: "preset-mobile-spotty-connection",
    name: "Mobile spotty connection",
    owner: "Mobile Team",
    states: ["offline", "success"],
    createdAt: "2026-04-10T18:15:00.000Z",
  },
];

const defaultRuns: TestRun[] = [
  { id: "RUN-1042", suite: "Dashboard States", result: "pass", at: "09:12 UTC" },
  { id: "RUN-1041", suite: "Offline Recovery", result: "pass", at: "08:41 UTC" },
  { id: "RUN-1040", suite: "Error + Retry", result: "fail", at: "08:05 UTC" },
];

const LabStoreContext = createContext<LabStore | null>(null);

function formatRunTime(date: Date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }) + " UTC";
}

function createRunId(existingRuns: TestRun[]) {
  const maxId = existingRuns.reduce((max, run) => {
    const numeric = Number(run.id.replace("RUN-", ""));
    return Number.isFinite(numeric) ? Math.max(max, numeric) : max;
  }, 1042);

  return `RUN-${maxId + 1}`;
}

export function LabStoreProvider({ children }: { children: ReactNode }) {
  const [presets, setPresets] = useState<TeamPreset[]>(defaultPresets);
  const [runs, setRuns] = useState<TestRun[]>(defaultRuns);
  const [builderDraft, setBuilderDraft] = useState<{ name: string; owner: string; states: UIState[] } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<{ presets: TeamPreset[]; runs: TestRun[] }>;
      if (Array.isArray(parsed.presets)) setPresets(parsed.presets);
      if (Array.isArray(parsed.runs)) setRuns(parsed.runs);
    } catch {
      // Fall back to defaults if local storage is invalid.
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ presets, runs }));
  }, [presets, runs]);

  const value = useMemo<LabStore>(
    () => ({
      presets,
      runs,
      builderDraft,
      addPreset: ({ name, owner, states }) => {
        const preset: TeamPreset = {
          id: `preset-${crypto.randomUUID()}`,
          name,
          owner,
          states,
          createdAt: new Date().toISOString(),
        };
        setPresets((current) => [preset, ...current]);
        return preset;
      },
      addRun: ({ suite, result }) => {
        const run: TestRun = {
          id: createRunId(runs),
          suite,
          result,
          at: formatRunTime(new Date()),
        };
        setRuns((current) => [run, ...current]);
        return run;
      },
      loadPresetIntoBuilder: (presetId) => {
        const preset = presets.find((item) => item.id === presetId);
        if (!preset) return;
        setBuilderDraft({
          name: preset.name,
          owner: preset.owner,
          states: preset.states,
        });
      },
      clearBuilderDraft: () => {
        setBuilderDraft(null);
      },
    }),
    [builderDraft, presets, runs],
  );

  return <LabStoreContext.Provider value={value}>{children}</LabStoreContext.Provider>;
}

export function useLabStore() {
  const context = useContext(LabStoreContext);
  if (!context) {
    throw new Error("useLabStore must be used within LabStoreProvider");
  }
  return context;
}
