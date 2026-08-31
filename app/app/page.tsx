"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import PasskeyModal from "@/components/PasskeyModal";
import { ensurePolyfill } from "@/lib/webmcp/polyfill";
import { PHASES, transitionToPhase } from "@/lib/webmcp/stateEngine";
import { installPasskeyGate } from "@/lib/security/passkeyGate";
import { useWebMCP } from "@/hooks/useWebMCP";
import { useCrossTabSync } from "@/lib/sync/useCrossTabSync";
import { useAppStore } from "@/store/useAppStore";
import { Terminal, Wrench, Network, PlusCircle, Play } from "lucide-react";

const SAMPLE_PARAMS: Record<string, Record<string, unknown>> = {
  extract_page_context: { tab_id: "tab-main" },
  validate_policy_claim: { claim_id: "CLM-9082", policy_code: "EU261" },
  stage_payout_claim: { amount: 600, account_iban: "DE89 3704 0044 0532 0130 00" },
  execute_payout_claim: { signed_token: "passkey:bio-auth-ok" },
};

const EVENT_COLOR: Record<string, string> = {
  register: "text-emerald-400",
  unregister: "text-amber-400",
  phase_transition: "text-cyan-400",
  tool_call: "text-neutral-200",
};

export default function SandboxPage() {
  const { activePhase, registeredTools, auditLogs, callTool } = useWebMCP();
  const syncedTabs = useAppStore((s) => s.syncedTabs);

  useCrossTabSync();

  useEffect(() => {
    ensurePolyfill();
    installPasskeyGate();
    transitionToPhase(1);
  }, []);

  const openNewTab = () => {
    const w = window.open("/app", "_blank");
    if (w) w.focus();
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <PasskeyModal />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">WebMCP Sandbox</h1>
            <p className="mt-1 text-sm text-neutral-400">
              Client-side modelContext bridge — state machine phases, tool registry, and execution audit.
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-neutral-800 bg-neutral-900 p-1">
            {(Object.keys(PHASES) as unknown as number[]).map((n) => (
              <button
                key={n}
                onClick={() => transitionToPhase(n as 1 | 2 | 3)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  activePhase === n
                    ? "bg-emerald-500 text-neutral-950"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {n} · {PHASES[n as 1 | 2 | 3].label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
            <div className="mb-4 flex items-center gap-2">
              <Network className="h-4 w-4 text-emerald-400" />
              <h2 className="text-sm font-semibold text-white">Tab Coordinator</h2>
            </div>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs text-neutral-500">
                BroadcastChannel • {syncedTabs.length} tab{syncedTabs.length === 1 ? "" : "s"} synced
              </span>
              <button
                onClick={openNewTab}
                className="flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-950 px-2.5 py-1.5 text-[11px] font-medium text-neutral-300 transition hover:border-emerald-500/40 hover:text-emerald-400"
              >
                <PlusCircle className="h-3 w-3" />
                Open Tab
              </button>
            </div>
            <div className="space-y-2">
              {syncedTabs.length === 0 ? (
                <p className="rounded-lg border border-dashed border-neutral-800 p-4 text-xs text-neutral-500">
                  No peer tabs detected. Click &ldquo;Open Tab&rdquo; to spawn a synchronized window.
                </p>
              ) : (
                syncedTabs.map((tab) => (
                  <div
                    key={tab.id}
                    className="flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-950/60 px-3 py-2"
                  >
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        tab.active ? "bg-emerald-400" : "bg-neutral-700"
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-neutral-200">{tab.title}</p>
                      <p className="truncate font-mono text-[10px] text-neutral-500">{tab.url}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-neutral-600">
                      {tab.id.slice(0, 8)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
            <div className="mb-4 flex items-center gap-2">
              <Wrench className="h-4 w-4 text-amber-400" />
              <h2 className="text-sm font-semibold text-white">State Engine</h2>
            </div>
            <p className="mb-3 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-400">
              Phase {activePhase} — {PHASES[activePhase as 1 | 2 | 3].label}. Only phase-gated tools
              are registered.
            </p>
            <div className="space-y-3">
              {registeredTools.length === 0 ? (
                <p className="rounded-lg border border-dashed border-neutral-800 p-4 text-sm text-neutral-500">
                  No tools registered for this phase.
                </p>
              ) : (
                registeredTools.map((tool) => (
                  <div key={tool.name} className="rounded-lg border border-neutral-800 bg-neutral-950/60 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <code className="font-mono text-sm font-semibold text-emerald-400">
                        {tool.name}
                      </code>
                      <button
                        onClick={() => callTool(tool.name, SAMPLE_PARAMS[tool.name])}
                        className="flex items-center gap-1 rounded-md border border-neutral-800 bg-neutral-900 px-2 py-1 text-[10px] font-medium text-neutral-300 transition hover:border-emerald-500/40 hover:text-emerald-400"
                      >
                        <Play className="h-2.5 w-2.5" />
                        Call
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-neutral-400">{tool.description}</p>
                    {SAMPLE_PARAMS[tool.name] && (
                      <pre className="mt-2 overflow-x-auto rounded border border-neutral-800 bg-black p-2 font-mono text-[10px] text-neutral-500">
                        {JSON.stringify(SAMPLE_PARAMS[tool.name], null, 2)}
                      </pre>
                    )}
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
            <div className="mb-4 flex items-center gap-2">
              <Terminal className="h-4 w-4 text-emerald-400" />
              <h2 className="text-sm font-semibold text-white">Audit Terminal</h2>
            </div>
            <div className="terminal-scroll h-[28rem] overflow-y-auto rounded-lg border border-neutral-800 bg-black p-4 font-mono text-xs leading-relaxed">
              <p className="text-neutral-600">$ omnibridge init --runtime client-side</p>
              <p className="text-emerald-500">✓ navigator.modelContext polyfill installed</p>
              {auditLogs.map((log, i) => (
                <div key={i} className="mt-1 border-t border-neutral-900 pt-1">
                  <p className="flex gap-2 text-neutral-500">
                    <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                    <span className={EVENT_COLOR[log.event] ?? "text-neutral-200"}>
                      {log.event}
                    </span>
                    <span className="text-neutral-500">via {log.method}</span>
                  </p>
                  <pre className="overflow-x-auto text-neutral-400">
                    {JSON.stringify(log.payload, null, 2)}
                  </pre>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
