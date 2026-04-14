import PageShell from "./PageShell";

export default function SettingsPage() {
  return (
    <PageShell title="Settings" description="Configure environment defaults, API behavior, and project-level simulation controls.">
      <div className="space-y-3">
        <article className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
          <p className="text-sm font-semibold text-zinc-100">Simulation Defaults</p>
          <p className="mt-2 font-mono text-[10px] text-zinc-500">Initial State: success</p>
          <p className="font-mono text-[10px] text-zinc-500">Retry Delay: 2000ms</p>
          <p className="font-mono text-[10px] text-zinc-500">Toast Duration: 2200ms</p>
        </article>
        <article className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
          <p className="text-sm font-semibold text-zinc-100">API Test Defaults</p>
          <p className="mt-2 font-mono text-[10px] text-zinc-500">Method: GET</p>
          <p className="font-mono text-[10px] text-zinc-500">Timeout: 10s (planned)</p>
          <p className="font-mono text-[10px] text-zinc-500">Response Preview: 1200 chars</p>
        </article>
      </div>
    </PageShell>
  );
}
