import { create } from "zustand";

export interface TabMeta {
  id: string;
  title: string;
  url: string;
  active: boolean;
  lastSeen: number;
}

export interface AuditLog {
  timestamp: number;
  event: string;
  method: string;
  payload: Record<string, unknown>;
}

type AppState = {
  syncedTabs: TabMeta[];
  currentPhase: number;
  toolRegistry: WebMCPToolSchema[];
  auditLogs: AuditLog[];
  setSyncedTabs: (tabs: TabMeta[]) => void;
  setCurrentPhase: (phase: number) => void;
  setToolRegistry: (tools: WebMCPToolSchema[]) => void;
  addAuditLog: (log: Omit<AuditLog, "timestamp">) => void;
};

export const useAppStore = create<AppState>((set) => ({
  syncedTabs: [],
  currentPhase: 1,
  toolRegistry: [],
  auditLogs: [],
  setSyncedTabs: (syncedTabs) => set({ syncedTabs }),
  setCurrentPhase: (currentPhase) => set({ currentPhase }),
  setToolRegistry: (toolRegistry) => set({ toolRegistry }),
  addAuditLog: (log) =>
    set((s) => ({ auditLogs: [...s.auditLogs, { ...log, timestamp: Date.now() }] })),
}));
