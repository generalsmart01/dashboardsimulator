import { useMemo } from "react";

import { useLabStore } from "@/lib/lab-store";

import PageShell from "./PageShell";

export default function OverviewPage() {
  const { presets, runs } = useLabStore();
  const failedRuns = useMemo(() => runs.filter((run) => run.result === "fail").length, [runs]);

  const cards = [
    { label: "Saved Scenarios", value: String(presets.length), meta: "Shared across teams" },
    { label: "Components Covered", value: "48", meta: "Cards, tables, charts" },
    { label: "State Tests Run", value: String(runs.length), meta: "Logged from scenario builder" },
    { label: "Regression Alerts", value: String(failedRuns), meta: failedRuns ? "Needs review" : "No open alerts" },
  ];

  return (
    <PageShell title="Overview" description="Project health and recent simulation activity across your dashboard workflows.">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <article key={card.label} className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4 text-left">
            <p className="font-mono text-[10px] uppercase tracking-wide text-zinc-500">{card.label}</p>
            <p className="mt-1 text-2xl font-bold text-zinc-100">{card.value}</p>
            <p className="mt-1 font-mono text-[10px] text-zinc-600">{card.meta}</p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
