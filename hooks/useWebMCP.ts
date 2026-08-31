import { ensurePolyfill } from "@/lib/webmcp/polyfill";
import { useAppStore } from "@/store/useAppStore";

export function useWebMCP() {
  const activePhase = useAppStore((s) => s.currentPhase);
  const registeredTools = useAppStore((s) => s.toolRegistry);
  const auditLogs = useAppStore((s) => s.auditLogs);

  const callTool = async (toolName: string, params?: Record<string, unknown>) => {
    try {
      const result = await ensurePolyfill().callTool(toolName, params);
      useAppStore
        .getState()
        .addAuditLog({ event: "tool_call", method: toolName, payload: { params, result } });
      return result;
    } catch (err) {
      useAppStore
        .getState()
        .addAuditLog({ event: "rejected", method: toolName, payload: err as Record<string, unknown> });
      throw err;
    }
  };

  const inspectTools = () => ensurePolyfill().getTools();

  return { activePhase, registeredTools, auditLogs, callTool, inspectTools };
}
