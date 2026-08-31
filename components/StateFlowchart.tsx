"use client";

import { Workflow, ArrowRight } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { transitionToPhase } from "@/lib/webmcp/stateEngine";

const STEPS = [
  { n: 1, label: "Phase 1: Discovery" },
  { n: 2, label: "Phase 2: Evidence Match" },
  { n: 3, label: "Phase 3: Hardware Execution" },
];

export default function StateFlowchart() {
  const currentPhase = useAppStore((s) => s.currentPhase);

  return (
    <section className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
      <div className="mb-4 flex items-center gap-2">
        <Workflow className="h-4 w-4 text-cyan-400" />
        <h2 className="text-sm font-semibold text-white">State Machine</h2>
      </div>
      <div className="flex flex-col items-stretch gap-2">
        {STEPS.map((step, i) => {
          const active = step.n === currentPhase;
          const done = step.n < currentPhase;
          return (
            <div key={step.n} className="flex flex-col gap-2">
              <button
                onClick={() => transitionToPhase(step.n as 1 | 2 | 3)}
                className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-left transition ${
                  active
                    ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400"
                    : done
                    ? "border-neutral-700 bg-neutral-950/60 text-neutral-400 hover:text-white"
                    : "border-neutral-800 bg-neutral-950/60 text-neutral-500 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2 text-xs font-medium">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] ${
                      active ? "bg-emerald-500 text-neutral-950" : "bg-neutral-800 text-neutral-400"
                    }`}
                  >
                    {step.n}
                  </span>
                  {step.label}
                </span>
                {active && (
                  <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold text-neutral-950">
                    ACTIVE
                  </span>
                )}
              </button>
              {i < STEPS.length - 1 && (
                <ArrowRight className="ml-2.5 h-3 w-3 rotate-90 text-neutral-700 lg:hidden" />
              )}
              {i < STEPS.length - 1 && (
                <ArrowRight className="hidden h-3 w-3 self-center text-neutral-700 lg:block" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
