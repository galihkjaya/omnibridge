import { create } from "zustand";

export interface AuditLog {
  timestamp: number;
  event: string;
  method: string;
  payload: Record<string, unknown>;
}

type AppState = {
  currentPhase: number;
  toolRegistry: WebMCPToolSchema[];
  auditLogs: AuditLog[];
  setCurrentPhase: (phase: number) => void;
  setToolRegistry: (tools: WebMCPToolSchema[]) => void;
  addAuditLog: (log: Omit<AuditLog, "timestamp">) => void;
};

export const useAppStore = create<AppState>((set) => ({
  currentPhase: 1,
  toolRegistry: [],
  auditLogs: [],
  setCurrentPhase: (currentPhase) => set({ currentPhase }),
  setToolRegistry: (toolRegistry) => set({ toolRegistry }),
  addAuditLog: (log) =>
    set((s) => ({ auditLogs: [...s.auditLogs, { ...log, timestamp: Date.now() }] })),
}));
