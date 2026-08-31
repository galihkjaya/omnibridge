const registry = new Map<string, WebMCPToolSchema>();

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

const CONTRACT_METHODS = ["registerTool", "unregisterTool", "getTools", "callTool"] as const;

export function ensurePolyfill(): ModelContext {
  if (typeof window === "undefined") {
    throw new Error("navigator.modelContext polyfill requires a browser environment.");
  }

  const native = navigator.modelContext as ModelContext | undefined;
  const nativeUsable =
    native !== undefined && CONTRACT_METHODS.every((m) => typeof native[m] === "function");

  if (nativeUsable) return native;

  if (native === undefined) {
    Object.defineProperty(navigator, "modelContext", {
      value: polyfill,
      configurable: true,
      writable: true,
    });
  }

  // A native modelContext that exists but doesn't expose the full contract
  // (e.g. a partial WebMCP extension) is not safe to wrap — return the
  // client-side polyfill instead of a half API.
  return polyfill;
}
