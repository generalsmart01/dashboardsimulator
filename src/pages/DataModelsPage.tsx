import PageShell from "./PageShell";

const models = [
  { name: "RevenueMetric", fields: "id, timestamp, value, currency", status: "stable" },
  { name: "IntegrationStatus", fields: "provider, state, lastSyncAt", status: "draft" },
  { name: "AlertEvent", fields: "type, severity, source, message", status: "stable" },
];

export default function DataModelsPage() {
  return (
    <PageShell title="Data Models" description="Define mock schemas and dataset templates your dashboard scenarios run against.">
      <div className="overflow-hidden rounded-lg border border-zinc-800">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-zinc-800 bg-zinc-900/80 font-mono text-[10px] uppercase text-zinc-500">
            <tr>
              <th className="px-4 py-2">Model</th>
              <th className="px-4 py-2">Fields</th>
              <th className="px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {models.map((model) => (
              <tr key={model.name} className="border-b border-zinc-900 text-zinc-300 last:border-0">
                <td className="px-4 py-3 font-semibold">{model.name}</td>
                <td className="px-4 py-3 font-mono text-[11px] text-zinc-500">{model.fields}</td>
                <td className="px-4 py-3">
                  <span className="rounded bg-zinc-900 px-2 py-0.5 font-mono text-[10px] uppercase text-zinc-400">{model.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
