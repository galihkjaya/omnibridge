"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal, ClipboardCopy, Trash2, Check } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

const EVENT_COLOR: Record<string, string> = {
  register: "text-emerald-400",
  unregister: "text-amber-400",
  phase_transition: "text-cyan-400",
  passkey_required: "text-amber-400",
  passkey_approved: "text-emerald-400",
  rejected: "text-red-400",
  tool_call: "text-neutral-200",
};

export default function AuditTerminal() {
  const logs = useAppStore((s) => s.auditLogs);
  const clearLogs = useAppStore((s) => s.clearLogs);
  const [copied, setCopied] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs.length]);

  const copyLogs = async () => {
    await navigator.clipboard.writeText(JSON.stringify(logs, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
      <div className="mb-4 flex items-center gap-2">
        <Terminal className="h-4 w-4 text-emerald-400" />
        <h2 className="text-sm font-semibold text-white">JSON-RPC Audit Terminal</h2>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={copyLogs}
            className="flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-950 px-2.5 py-1.5 text-[11px] font-medium text-neutral-300 transition hover:border-emerald-500/40 hover:text-emerald-400"
          >
            {copied ? <Check className="h-3 w-3" /> : <ClipboardCopy className="h-3 w-3" />}
            {copied ? "Copied" : "Copy JSON Logs"}
          </button>
          <button
            onClick={clearLogs}
            className="flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-950 px-2.5 py-1.5 text-[11px] font-medium text-neutral-300 transition hover:border-red-500/40 hover:text-red-400"
          >
            <Trash2 className="h-3 w-3" />
            Clear Console
          </button>
        </div>
      </div>
      <div className="terminal-scroll h-80 overflow-y-auto rounded-lg border border-neutral-800 bg-black p-4 font-mono text-xs leading-relaxed">
        <p className="text-neutral-600">$ omnibridge init --runtime client-side</p>
        <p className="text-emerald-500">✓ navigator.modelContext polyfill installed</p>
        {logs.map((log, i) => (
          <div key={i} className="mt-1 border-t border-neutral-900 pt-1">
            <p className="flex gap-2 text-neutral-500">
              <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
              <span className={EVENT_COLOR[log.event] ?? "text-neutral-200"}>{log.event}</span>
              <span className="text-neutral-500">via {log.method}</span>
            </p>
            <pre className="overflow-x-auto text-neutral-400">{JSON.stringify(log.payload)}</pre>
          </div>
        ))}
        <div ref={endRef} />
      </div>
    </section>
  );
}
