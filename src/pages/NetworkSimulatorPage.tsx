import PageShell from "./PageShell";

const profiles = [
  { name: "Offline Mode", latency: "No connection", failureRate: "100%" },
  { name: "Slow 3G", latency: "1200ms", failureRate: "8%" },
  { name: "Flaky LTE", latency: "450ms", failureRate: "18%" },
  { name: "High Loss WiFi", latency: "250ms", failureRate: "30%" },
];

export default function NetworkSimulatorPage() {
  return (
    <PageShell title="Network Simulator" description="Apply realistic network conditions to test retries, stale data, and resilience handling.">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {profiles.map((profile) => (
          <article key={profile.name} className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
            <p className="text-sm font-semibold text-zinc-100">{profile.name}</p>
            <p className="mt-2 font-mono text-[10px] text-zinc-500">Latency: {profile.latency}</p>
            <p className="font-mono text-[10px] text-zinc-500">Failure rate: {profile.failureRate}</p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
