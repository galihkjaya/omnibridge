import { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import type { TabMeta } from "@/store/useAppStore";

const CHANNEL_NAME = "omnibridge_state_sync";
const TICK_MS = 1000;
const STALE_MS = 2500;

const tabId =
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `tab-${Math.random().toString(36).slice(2)}`;

function snapshot() {
  const s = useAppStore.getState();
  return {
    syncedTabs: s.syncedTabs,
    currentPhase: s.currentPhase,
    toolRegistry: s.toolRegistry.map(({ handler, ...schema }) => schema),
    auditLogs: s.auditLogs,
    agentMessages: s.agentMessages,
  };
}

function selfTab(): TabMeta {
  return {
    id: tabId,
    title: document.title,
    url: location.href,
    active: typeof document.hasFocus === "function" ? document.hasFocus() : true,
    lastSeen: Date.now(),
  };
}

function mergeTabs(incoming: TabMeta[]): TabMeta[] {
  const now = Date.now();
  const alive = incoming.filter((t) => now - t.lastSeen < STALE_MS);
  const self = selfTab();
  const idx = alive.findIndex((t) => t.id === self.id);
  if (idx >= 0) alive[idx] = self;
  else alive.push(self);
  return alive.sort((a, b) => a.id.localeCompare(b.id));
}

export function useCrossTabSync() {
  useEffect(() => {
    if (typeof window === "undefined" || !("BroadcastChannel" in window)) return;

    const channel = new BroadcastChannel(CHANNEL_NAME);
    let applyingRemote = false;

    channel.onmessage = (e: MessageEvent) => {
      const inc = e.data;
      if (!inc?.syncedTabs) return;
      applyingRemote = true;
      useAppStore.setState({
        syncedTabs: mergeTabs(inc.syncedTabs),
        currentPhase: inc.currentPhase,
        toolRegistry: inc.toolRegistry,
        auditLogs: inc.auditLogs,
        agentMessages: inc.agentMessages,
      });
      applyingRemote = false;
    };

    const broadcast = () => channel.postMessage(snapshot());
    const unsubscribe = useAppStore.subscribe(() => {
      if (!applyingRemote) broadcast();
    });

    broadcast();
    const interval = setInterval(broadcast, TICK_MS);

    return () => {
      unsubscribe();
      clearInterval(interval);
      channel.close();
    };
  }, []);
}
