"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import PasskeyModal from "@/components/PasskeyModal";
import AgentChat from "@/components/AgentChat";
import AgentSimulator from "@/components/AgentSimulator";
import StateFlowchart from "@/components/StateFlowchart";
import ToolInspector from "@/components/ToolInspector";
import AuditTerminal from "@/components/AuditTerminal";
import { ensurePolyfill } from "@/lib/webmcp/polyfill";
import { installPasskeyGate } from "@/lib/security/passkeyGate";
import { transitionToPhase } from "@/lib/webmcp/stateEngine";
import { useCrossTabSync } from "@/lib/sync/useCrossTabSync";
import { useAppStore } from "@/store/useAppStore";
import { Target, Layers } from "lucide-react";

export default function SandboxPage() {
  const tabCount = useAppStore((s) => s.syncedTabs.length);

  useCrossTabSync();

  useEffect(() => {
    ensurePolyfill();
    installPasskeyGate();
    transitionToPhase(1);
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar />
      <PasskeyModal />
      <div className="mx-auto max-w-[90rem] px-6 py-8">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400">
            <Target className="h-3.5 w-3.5" />
            Active Task: EU261 Flight Delay Compensation
          </span>
          <span className="flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-400">
            <Layers className="h-3.5 w-3.5" />
            📑 {tabCount} Tab{tabCount === 1 ? "" : "s"} Connected (BroadcastChannel Active)
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <AgentChat />
            <AgentSimulator />
          </div>
          <div className="space-y-6 lg:col-span-3">
            <StateFlowchart />
            <ToolInspector />
            <AuditTerminal />
          </div>
        </div>
      </div>
    </main>
  );
}
