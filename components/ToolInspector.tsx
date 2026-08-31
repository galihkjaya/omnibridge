"use client";

import { FolderTree } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { TOOLS } from "@/lib/webmcp/tools";
import { GATED_TOOL } from "@/lib/security/passkeyGate";

function statusOf(name: string, registered: boolean) {
  if (!registered) return { badge: "⚪ Unregistered", cls: "text-neutral-500 border-neutral-800" };
  if (name === GATED_TOOL) return { badge: "🔒 Hardware Gated", cls: "text-amber-400 border-amber-500/30" };
  return { badge: "🟢 Registered", cls: "text-emerald-400 border-emerald-500/30" };
}

export default function ToolInspector() {
  const registered = useAppStore((s) => s.toolRegistry);
  const names = new Set(registered.map((t) => t.name));

  return (
    <section className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
      <div className="mb-4 flex items-center gap-2">
        <FolderTree className="h-4 w-4 text-amber-400" />
        <h2 className="text-sm font-semibold text-white">Active Tool Inspector</h2>
      </div>
      <div className="space-y-2">
        {TOOLS.map((tool) => {
          const { badge, cls } = statusOf(tool.name, names.has(tool.name));
          return (
            <div key={tool.name} className="rounded-lg border border-neutral-800 bg-neutral-950/60">
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <code className="font-mono text-xs font-semibold text-neutral-200">
                  {tool.name}
                </code>
                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${cls}`}>
                  {badge}
                </span>
              </div>
              <pre className="overflow-x-auto border-t border-neutral-800/60 bg-black px-3 py-2 font-mono text-[10px] leading-relaxed text-neutral-500">
                {JSON.stringify(tool.parameters ?? {}, null, 2)}
              </pre>
            </div>
          );
        })}
      </div>
    </section>
  );
}
