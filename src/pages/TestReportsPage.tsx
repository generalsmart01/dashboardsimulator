import { useLabStore } from "@/lib/lab-store";

import PageShell from "./PageShell";

export default function TestReportsPage() {
  const { runs } = useLabStore();

  return (
    <PageShell title="Test Reports" description="Track scenario execution history and quickly spot state-related regressions.">
      <div className="space-y-2">
        {runs.map((run) => (
          <article key={run.id} className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/60 px-4 py-3">
            <div>
              <p className="font-mono text-[11px] text-zinc-400">{run.id}</p>
              <p className="text-sm text-zinc-100">{run.suite}</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[10px] text-zinc-500">{run.at}</p>
              <span
                className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase ${
                  run.result === "pass" ? "bg-emerald-950 text-emerald-400" : "bg-red-950 text-red-400"
                }`}
              >
                {run.result}
              </span>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
