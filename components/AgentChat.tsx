"use client";

import { useEffect, useRef } from "react";
import { Bot, MessageSquare } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

export default function AgentChat() {
  const messages = useAppStore((s) => s.agentMessages);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  return (
    <section className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
      <div className="mb-4 flex items-center gap-2">
        <MessageSquare className="h-4 w-4 text-emerald-400" />
        <h2 className="text-sm font-semibold text-white">Human-Agent Collaboration</h2>
        <span className="ml-auto rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
          Live
        </span>
      </div>
      <div className="terminal-scroll max-h-72 space-y-3 overflow-y-auto pr-1">
        {messages.length === 0 ? (
          <p className="rounded-lg border border-dashed border-neutral-800 p-4 text-sm text-neutral-500">
            The agent will narrate each phase here. Use the simulator below to begin.
          </p>
        ) : (
          messages.map((m) => (
            <div key={m.id} className="flex gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-950">
                <Bot className="h-3.5 w-3.5 text-emerald-400" />
              </div>
              <div className="min-w-0 flex-1 rounded-lg rounded-tl-none border border-neutral-800 bg-neutral-950/60 px-3 py-2">
                <p className="text-[10px] text-neutral-600">
                  {new Date(m.time).toLocaleTimeString()}
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-neutral-300">{m.text}</p>
              </div>
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>
    </section>
  );
}
