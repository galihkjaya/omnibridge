const registry = new Map<string, WebMCPToolSchema>();

export function ensurePolyfill(): ModelContext {
  if (typeof window === "undefined") {
    throw new Error("navigator.modelContext polyfill requires a browser environment.");
  }

  if (navigator.modelContext) return navigator.modelContext;

  const polyfill: ModelContext = {
    registerTool(tool) {
      registry.set(tool.name, tool);
    },
    unregisterTool(toolName) {
      registry.delete(toolName);
    },
    getTools() {
      return [...registry.values()];
    },
    async callTool(toolName, params) {
      const tool = registry.get(toolName);
      if (!tool?.handler) {
        throw new Error(`Tool "${toolName}" is not registered or has no handler.`);
      }
      return tool.handler(params);
    },
  };

  Object.defineProperty(navigator, "modelContext", {
    value: polyfill,
    configurable: true,
    writable: true,
  });

  return navigator.modelContext;
}
