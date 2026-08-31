import { ensurePolyfill } from "@/lib/webmcp/polyfill";
import { TOOLS } from "@/lib/webmcp/tools";
import { useAppStore } from "@/store/useAppStore";

export const PHASES = {
  1: { label: "Discovery", tools: ["extract_page_context"] },
  2: { label: "Evidence Validation", tools: ["validate_policy_claim", "stage_payout_claim"] },
  3: { label: "Hardware Execution", tools: ["execute_payout_claim"] },
} satisfies Record<number, { label: string; tools: string[] }>;

export type PhaseNumber = keyof typeof PHASES;

export function transitionToPhase(phaseNumber: PhaseNumber) {
  const ctx = ensurePolyfill();
  const target = PHASES[phaseNumber];
  const { addAuditLog, setCurrentPhase, setToolRegistry } = useAppStore.getState();

  for (const tool of ctx.getTools()) {
    if (!target.tools.includes(tool.name)) {
      ctx.unregisterTool(tool.name);
      addAuditLog({ event: "unregister", method: "unregisterTool", payload: { tool: tool.name, phase: phaseNumber } });
    }
  }

  for (const name of target.tools) {
    const tool = TOOLS.find((t) => t.name === name);
    if (tool && !ctx.getTools().some((t) => t.name === name)) {
      ctx.registerTool(tool);
      addAuditLog({ event: "register", method: "registerTool", payload: { tool: name, phase: phaseNumber } });
    }
  }

  setCurrentPhase(phaseNumber);
  setToolRegistry(ctx.getTools());
  addAuditLog({
    event: "phase_transition",
    method: "transitionToPhase",
    payload: {
      phase: phaseNumber,
      label: target.label,
      active_tools: ctx.getTools().map((t) => t.name),
    },
  });
}
