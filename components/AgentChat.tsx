"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, MessageSquare, Send } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

export default function AgentChat() {
  const messages = useAppStore((s) => s.agentMessages);
  const pushAgentMessage = useAppStore((s) => s.pushAgentMessage);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    pushAgentMessage(text, "user");
    setInput("");
  };

  return (
    <section className="flex h-full flex-col rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
      <div className="mb-4 flex items-center gap-2">
        <MessageSquare className="h-4 w-4 text-emerald-400" />
        <h2 className="text-sm font-semibold text-white">Human-Agent Collaboration</h2>
        <span className="ml-auto rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
          Live
        </span>
      </div>
      <div className="flex-1 max-h-[220px] space-y-3 overflow-y-auto pr-1 terminal-scroll">
        {messages.length === 0 ? (
          <p className="rounded-lg border border-dashed border-neutral-800 p-4 text-sm text-neutral-500">
            Ask the agent to extract, validate, or execute a payout. Or use the simulator below.
          </p>
        ) : (
          messages.map((m) =>
            m.role === "user" ? (
              <div key={m.id} className="flex justify-end">
                <div className="max-w-[85%] rounded-lg rounded-tr-none border border-emerald-500/30 bg-emerald-500/10 px-3 py-2">
                  <p className="text-[10px] text-neutral-500">
                    {new Date(m.time).toLocaleTimeString()}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-neutral-200">{m.text}</p>
                </div>
              </div>
            ) : (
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
            )
          )
        )}
        <div ref={endRef} />
      </div>
      <form onSubmit={handleSend} className="mt-3 flex gap-2 border-t border-neutral-800 pt-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Send instruction to agent (e.g., Extract flight details)..."
          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2 font-mono text-xs text-white placeholder:text-neutral-600 focus:border-emerald-500 focus:outline-none"
        />
        <button
          type="submit"
          className="flex items-center justify-center rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-black transition hover:bg-emerald-400"
          aria-label="Send"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </section>
  );
}
