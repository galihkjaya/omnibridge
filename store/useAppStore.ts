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

export interface AgentMessage {
  id: string;
  time: number;
  text: string;
  role: "user" | "agent";
}

export interface PasskeyGateState {
  open: boolean;
  tool: string | null;
}

type AppState = {
  syncedTabs: TabMeta[];
  currentPhase: number;
  toolRegistry: WebMCPToolSchema[];
  auditLogs: AuditLog[];
  agentMessages: AgentMessage[];
  passkeyGate: PasskeyGateState;
  setSyncedTabs: (tabs: TabMeta[]) => void;
  setCurrentPhase: (phase: number) => void;
  setToolRegistry: (tools: WebMCPToolSchema[]) => void;
  addAuditLog: (log: Omit<AuditLog, "timestamp">) => void;
  clearLogs: () => void;
  pushAgentMessage: (text: string, role?: AgentMessage["role"]) => void;
  setPasskeyGate: (gate: PasskeyGateState) => void;
};

export const useAppStore = create<AppState>((set) => ({
  syncedTabs: [],
  currentPhase: 1,
  toolRegistry: [],
  auditLogs: [],
  agentMessages: [],
  passkeyGate: { open: false, tool: null },
  setSyncedTabs: (syncedTabs) => set({ syncedTabs }),
  setCurrentPhase: (currentPhase) => set({ currentPhase }),
  setToolRegistry: (toolRegistry) => set({ toolRegistry }),
  addAuditLog: (log) =>
    set((s) => ({ auditLogs: [...s.auditLogs, { ...log, timestamp: Date.now() }] })),
  clearLogs: () => set({ auditLogs: [] }),
  pushAgentMessage: (text, role = "agent") =>
    set((s) => ({
      agentMessages: [
        ...s.agentMessages,
        { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, time: Date.now(), text, role },
      ],
    })),
  setPasskeyGate: (passkeyGate) => set({ passkeyGate }),
}));
