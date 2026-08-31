"use client";

import { useEffect, useState } from "react";
import { Lock, Zap, X } from "lucide-react";

const STORAGE_KEY = "OMNIBRIDGE_OPENAI_KEY";

export default function APIKeyModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [value, setValue] = useState("");

  useEffect(() => {
    if (open) setValue(sessionStorage.getItem(STORAGE_KEY) ?? "");
  }, [open]);

  if (!open) return null;

  const save = () => {
    sessionStorage.setItem(STORAGE_KEY, value.trim());
    onClose();
  };

  const clear = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setValue("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between">
          <h2 className="text-lg font-semibold text-white">
            Local LLM API Key Configuration
          </h2>
          <button
            onClick={onClose}
            className="rounded p-1 text-neutral-500 transition hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mb-5 text-sm leading-relaxed text-neutral-400">
          Native WebMCP executes automatically when opened in ChatGPT Desktop or
          WebMCP-enabled Chrome. For testing in standard browsers, paste an
          OpenAI API key below. Keys are stored strictly in{" "}
          <code className="rounded bg-neutral-800 px-1 py-0.5 font-mono text-xs text-amber-400">
            sessionStorage
          </code>{" "}
          and never transmitted to external cloud servers.
        </p>
        <input
          type="password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="sk-proj-..."
          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2.5 font-mono text-sm text-white placeholder:text-neutral-600 focus:border-emerald-500/50 focus:outline-none"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-400">
            <Lock className="h-3 w-3" /> Zero-Cloud Storage
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-400">
            <Zap className="h-3 w-3" /> Client-Side Execution Only
          </span>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={clear}
            className="rounded-lg border border-neutral-800 px-3 py-2 text-xs font-medium text-neutral-300 transition hover:border-neutral-700 hover:text-white"
          >
            Clear Local Key
          </button>
          <button
            onClick={save}
            className="rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-neutral-950 transition hover:bg-emerald-400"
          >
            Save Session Key
          </button>
        </div>
      </div>
    </div>
  );
}
