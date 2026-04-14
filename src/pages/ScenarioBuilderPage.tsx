import { useEffect, useState } from "react";
import { Activity, FolderOpen, LayoutDashboard, Settings, Users } from "lucide-react";

import DashboardStateSimulator from "@/components/DashboardStateSimulator";
import { useLabStore } from "@/lib/lab-store";
import { UI_STATES } from "@/lib/constants";
import type { UIState } from "@/lib/types";

import PageShell from "./PageShell";

export default function ScenarioBuilderPage() {
  const { addPreset, addRun, builderDraft, clearBuilderDraft } = useLabStore();
  const [scenarioName, setScenarioName] = useState("New dashboard scenario");
  const [owner, setOwner] = useState("Frontend Team");
  const [selectedStates, setSelectedStates] = useState<UIState[]>(["success", "loading", "error"]);
  const [previewState, setPreviewState] = useState<UIState>("success");
  const [result, setResult] = useState<"pass" | "fail">("pass");
  const [loadedPresetName, setLoadedPresetName] = useState<string | null>(null);
  const [apiUrl, setApiUrl] = useState("https://jsonplaceholder.typicode.com/todos/1");
  const [apiMethod, setApiMethod] = useState<"GET" | "POST">("GET");
  const [apiBody, setApiBody] = useState('{\n  "title": "test request"\n}');
  const [apiStatus, setApiStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [apiResponse, setApiResponse] = useState<string>("");

  useEffect(() => {
    if (!builderDraft) return;
    setScenarioName(builderDraft.name);
    setOwner(builderDraft.owner);
    const nextStates: UIState[] = builderDraft.states.length ? builderDraft.states : ["success"];
    setSelectedStates(nextStates);
    setPreviewState(nextStates[0]);
    setLoadedPresetName(builderDraft.name);
    clearBuilderDraft();
  }, [builderDraft, clearBuilderDraft]);

  const toggleState = (state: UIState) => {
    setSelectedStates((current) => {
      if (current.includes(state)) {
        const next = current.filter((item) => item !== state);
        const fallback = next[0] ?? "success";
        if (!next.includes(previewState)) {
          setPreviewState(fallback);
        }
        return next;
      }
      return [...current, state];
    });
  };

  const handleSavePreset = () => {
    addPreset({
      name: scenarioName.trim() || "Untitled scenario",
      owner: owner.trim() || "Unknown team",
      states: selectedStates.length > 0 ? selectedStates : ["success"],
    });
  };

  const handleLogRun = () => {
    addRun({
      suite: scenarioName.trim() || "Untitled scenario",
      result,
    });
  };

  const handleApiTest = async () => {
    try {
      setApiStatus("loading");
      setPreviewState("loading");
      setApiResponse("");
      const options: RequestInit = { method: apiMethod };
      if (apiMethod === "POST") {
        options.headers = { "Content-Type": "application/json" };
        options.body = apiBody;
      }

      const response = await fetch(apiUrl, options);
      const text = await response.text();
      setApiResponse(text.slice(0, 1200));
      if (response.ok) {
        setApiStatus("success");
        setPreviewState("success");
      } else {
        setApiStatus("error");
        setPreviewState("error");
      }
    } catch (error) {
      setApiStatus("error");
      setPreviewState("error");
      setApiResponse(error instanceof Error ? error.message : "Request failed");
    }
  };

  return (
    <PageShell
      title="Scenario Builder"
      description="Configure and preview loading, error, empty, and offline states with your own dashboard branding."
      className="space-y-4"
    >
      {loadedPresetName && (
        <div className="rounded-md border border-blue-800 bg-blue-950/50 px-3 py-2 font-mono text-[11px] text-blue-300">
          Loaded preset: {loadedPresetName}
        </div>
      )}
      <section className="grid gap-3 rounded-lg border border-zinc-900 bg-zinc-900/40 p-4 lg:grid-cols-2">
        <div className="space-y-3">
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-wide text-zinc-500">Scenario Name</label>
            <input
              value={scenarioName}
              onChange={(event) => setScenarioName(event.target.value)}
              className="w-full rounded-md border border-zinc-800 bg-[#0c1018] px-3 py-2 text-sm text-zinc-100 outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-wide text-zinc-500">Owner Team</label>
            <input
              value={owner}
              onChange={(event) => setOwner(event.target.value)}
              className="w-full rounded-md border border-zinc-800 bg-[#0c1018] px-3 py-2 text-sm text-zinc-100 outline-none focus:border-blue-500"
            />
          </div>
        </div>
        <div className="space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-wide text-zinc-500">Included States</p>
          <div className="flex flex-wrap gap-1.5">
            {UI_STATES.map((state) => {
              const active = selectedStates.includes(state);
              return (
                <button
                  key={state}
                  type="button"
                  onClick={() => toggleState(state)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide ${
                    active
                      ? "border-blue-700 bg-blue-950 text-blue-300"
                      : "border-zinc-800 bg-zinc-900 text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {state}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={previewState}
              onChange={(event) => setPreviewState(event.target.value as UIState)}
              className="rounded-md border border-zinc-800 bg-[#0c1018] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 outline-none"
            >
              {(selectedStates.length ? selectedStates : ["success"]).map((state) => (
                <option key={state} value={state}>
                  Preview {state.toUpperCase()}
                </option>
              ))}
            </select>
            <select
              value={result}
              onChange={(event) => setResult(event.target.value as "pass" | "fail")}
              className="rounded-md border border-zinc-800 bg-[#0c1018] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 outline-none"
            >
              <option value="pass">Log PASS run</option>
              <option value="fail">Log FAIL run</option>
            </select>
            <button
              type="button"
              onClick={handleSavePreset}
              className="rounded-md border border-emerald-700 bg-emerald-950 px-2.5 py-1.5 font-mono text-[11px] text-emerald-300"
            >
              Save preset
            </button>
            <button
              type="button"
              onClick={handleLogRun}
              className="rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 font-mono text-[11px] text-zinc-300"
            >
              Log test run
            </button>
          </div>
        </div>
      </section>

      <section className="space-y-3 rounded-lg border border-zinc-900 bg-zinc-900/40 p-4">
        <p className="font-mono text-[10px] uppercase tracking-wide text-zinc-500">API Test Console</p>
        <div className="grid gap-2 md:grid-cols-[110px_1fr]">
          <select
            value={apiMethod}
            onChange={(event) => setApiMethod(event.target.value as "GET" | "POST")}
            className="rounded-md border border-zinc-800 bg-[#0c1018] px-2.5 py-2 font-mono text-[11px] text-zinc-300 outline-none"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
          </select>
          <input
            value={apiUrl}
            onChange={(event) => setApiUrl(event.target.value)}
            className="w-full rounded-md border border-zinc-800 bg-[#0c1018] px-3 py-2 text-sm text-zinc-100 outline-none focus:border-blue-500"
            placeholder="https://api.example.com/dashboard"
          />
        </div>
        {apiMethod === "POST" && (
          <textarea
            value={apiBody}
            onChange={(event) => setApiBody(event.target.value)}
            className="h-24 w-full rounded-md border border-zinc-800 bg-[#0c1018] px-3 py-2 font-mono text-[11px] text-zinc-300 outline-none focus:border-blue-500"
          />
        )}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleApiTest}
            className="rounded-md border border-blue-700 bg-blue-950 px-2.5 py-1.5 font-mono text-[11px] text-blue-300"
          >
            Send request
          </button>
          <span className="font-mono text-[10px] text-zinc-500">
            Status: {apiStatus === "idle" ? "Not run" : apiStatus.toUpperCase()}
          </span>
        </div>
        {apiResponse && (
          <pre className="max-h-48 overflow-auto rounded-md border border-zinc-800 bg-[#0c1018] p-3 text-left font-mono text-[11px] text-zinc-300">
            {apiResponse}
          </pre>
        )}
      </section>

      <div className="overflow-hidden rounded-lg border border-zinc-900">
        <DashboardStateSimulator
          fullscreen={false}
          activeState={previewState}
          onActiveStateChange={setPreviewState}
          enabledStates={selectedStates.length ? selectedStates : ["success"]}
          title="Team Performance Overview"
          branding={{ initials: "AC", name: "Acme Dash", version: "v1.0" }}
          nav={{
            mainItems: [
              { icon: LayoutDashboard, label: "Dashboard", active: true },
              { icon: Activity, label: "Insights" },
              { icon: FolderOpen, label: "Projects" },
            ],
            configItems: [
              { icon: Users, label: "Members" },
              { icon: Settings, label: "Settings" },
            ],
          }}
        />
      </div>
    </PageShell>
  );
}
