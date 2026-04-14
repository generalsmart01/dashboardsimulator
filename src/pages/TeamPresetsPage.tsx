import { useNavigate } from "react-router-dom";

import { useLabStore } from "@/lib/lab-store";

import PageShell from "./PageShell";

export default function TeamPresetsPage() {
  const navigate = useNavigate();
  const { presets, loadPresetIntoBuilder } = useLabStore();

  const handleLoadPreset = (presetId: string) => {
    loadPresetIntoBuilder(presetId);
    navigate("/scenario-builder");
  };

  return (
    <PageShell title="Team Presets" description="Share reproducible scenario bundles so every team tests the same edge cases.">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {presets.map((preset) => (
          <article key={preset.id} className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
            <p className="text-sm font-semibold text-zinc-100">{preset.name}</p>
            <p className="mt-2 font-mono text-[10px] text-zinc-500">Owner: {preset.owner}</p>
            <p className="font-mono text-[10px] text-zinc-500">States: {preset.states.join(", ")}</p>
            <button
              type="button"
              onClick={() => handleLoadPreset(preset.id)}
              className="mt-3 rounded-md border border-blue-700 bg-blue-950 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wide text-blue-300"
            >
              Load in builder
            </button>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
