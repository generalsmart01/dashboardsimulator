import PageShell from "./PageShell";

const components = [
  "KPI Cards",
  "Data Tables",
  "Trend Charts",
  "Empty States",
  "Error Banners",
  "Offline Notices",
];

export default function ComponentPlaygroundPage() {
  return (
    <PageShell
      title="Component Playground"
      description="Validate component behavior across all states before integrating into production dashboards."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {components.map((component) => (
          <article key={component} className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
            <p className="text-sm font-semibold text-zinc-100">{component}</p>
            <p className="mt-2 font-mono text-[10px] text-zinc-500">Ready for state simulation and visual regression checks.</p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
