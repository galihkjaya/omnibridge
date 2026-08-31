"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import { ensurePolyfill } from "@/lib/webmcp/polyfill";
import { TOOLS, registerAllTools } from "@/lib/webmcp/tools";
import { useWebMCP } from "@/hooks/useWebMCP";
import { useCrossTabSync } from "@/lib/sync/useCrossTabSync";
import { useAppStore } from "@/store/useAppStore";
import { Terminal, Wrench, Network, PlusCircle } from "lucide-react";

export default function SandboxPage() {
  const { activePhase, registeredTools } = useWebMCP();
  const syncedTabs = useAppStore((s) => s.syncedTabs);

  useCrossTabSync();

  useEffect(() => {
    ensurePolyfill();
    useAppStore.getState().setToolRegistry(registerAllTools());
    useAppStore
      .getState()
      .addAuditLog({ event: "register", method: "registerTool", payload: { tools: TOOLS.map((t) => t.name) } });
  }, []);

  const openNewTab = () => {
    const w = window.open("/app", "_blank");
    if (w) w.focus();
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">WebMCP Sandbox</h1>
            <p className="mt-1 text-sm text-neutral-400">
              Client-side modelContext bridge — state machine phases, tool registry, and execution audit.
            </p>
          </div>
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            Phase {activePhase} • Discovery
          </span>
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
            <div className="space-y-3">
              {registeredTools.length === 0 ? (
                <p className="rounded-lg border border-dashed border-neutral-800 p-4 text-sm text-neutral-500">
                  No tools registered yet. The state engine will populate the registry as task phases advance.
                </p>
              ) : (
                registeredTools.map((tool) => (
                  <div key={tool.name} className="rounded-lg border border-neutral-800 bg-neutral-950/60 p-4">
                    <code className="font-mono text-sm font-semibold text-emerald-400">{tool.name}</code>
                    <p className="mt-1 text-xs text-neutral-400">{tool.description}</p>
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
            <div className="terminal-scroll h-64 overflow-y-auto rounded-lg border border-neutral-800 bg-black p-4 font-mono text-xs leading-relaxed">
              <p className="text-neutral-600">$ omnibridge init --runtime client-side</p>
              <p className="text-emerald-500">✓ navigator.modelContext polyfill installed</p>
              <p className="text-neutral-600">_</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
