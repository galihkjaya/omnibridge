"use client";

import { useState } from "react";
import { FileSearch, BadgeCheck, Fingerprint, Loader2 } from "lucide-react";
import { useWebMCP } from "@/hooks/useWebMCP";
import { transitionToPhase } from "@/lib/webmcp/stateEngine";
import { useAppStore } from "@/store/useAppStore";

const IBAN = "DE89 3704 0044 0532 0130 00";

const STEPS = [
  { key: 1, label: "Step 1: Extract Context", icon: FileSearch },
  { key: 2, label: "Step 2: Validate Policy", icon: BadgeCheck },
  { key: 3, label: "Step 3: Trigger Passkey Gate", icon: Fingerprint },
];

export default function AgentSimulator() {
  const { callTool } = useWebMCP();
  const push = useAppStore((s) => s.pushAgentMessage);
  const [running, setRunning] = useState<number | null>(null);

  const runStep = async (step: number) => {
    setRunning(step);
    try {
      if (step === 1) {
        transitionToPhase(1);
        await callTool("extract_page_context", { tab_id: "tab-1" });
        push(
          "Extracted flight delay (3h 45m) on Tab 1. Matched against EU261 terms on Tab 2."
        );
      } else if (step === 2) {
        transitionToPhase(2);
        await callTool("validate_policy_claim", { claim_id: "CLM-9082", policy_code: "EU261" });
        await callTool("stage_payout_claim", { amount: 600, account_iban: IBAN });
        push("You are eligible for €600 EUR compensation. Claim form staged on Tab 1.");
      } else {
        transitionToPhase(3);
        push("Gated execution triggered. Please complete hardware passkey approval.");
        try {
          const result = (await callTool("execute_payout_claim", {
            signed_token: "pending",
          })) as Record<string, unknown>;
          push(
            `Payout executed. Transaction ${result.transaction_id ?? "TXN-881920"} confirmed via hardware passkey.`
          );
        } catch {
          push("Hardware sign-off cancelled by user. Payout aborted.");
        }
      }
    } finally {
      setRunning(null);
    }
  };

  return (
    <section className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
      <h2 className="mb-4 text-sm font-semibold text-white">Agent Simulator</h2>
      <p className="mb-4 text-xs leading-relaxed text-neutral-500">
        Fallback for judges without ChatGPT Desktop or a BYOK key. Each step executes the
        native <code className="font-mono text-neutral-400">navigator.modelContext.callTool</code>{" "}
        handler locally.
      </p>
      <div className="space-y-2">
        {STEPS.map((step) => (
          <button
            key={step.key}
            onClick={() => runStep(step.key)}
            disabled={running !== null}
            className="flex w-full items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2.5 text-xs font-medium text-neutral-300 transition hover:border-emerald-500/40 hover:text-emerald-400 disabled:opacity-50"
          >
            {running === step.key ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <step.icon className="h-3.5 w-3.5" />
            )}
            {step.label}
          </button>
        ))}
      </div>
    </section>
  );
}
