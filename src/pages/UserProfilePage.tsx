import PageShell from "./PageShell";

export default function UserProfilePage() {
  return (
    <PageShell title="User Profile" description="Manage your profile details, team context, and default workspace preferences.">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <article className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
          <p className="text-sm font-semibold text-zinc-100">Account</p>
          <p className="mt-2 font-mono text-[10px] text-zinc-500">Name: Micha Developer</p>
          <p className="font-mono text-[10px] text-zinc-500">Role: Frontend Engineer</p>
          <p className="font-mono text-[10px] text-zinc-500">Team: Platform UI</p>
        </article>
        <article className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
          <p className="text-sm font-semibold text-zinc-100">Preferences</p>
          <p className="mt-2 font-mono text-[10px] text-zinc-500">Default View: Scenario Builder</p>
          <p className="font-mono text-[10px] text-zinc-500">Theme: Dark</p>
          <p className="font-mono text-[10px] text-zinc-500">Timezone: UTC</p>
        </article>
      </div>
    </PageShell>
  );
}
