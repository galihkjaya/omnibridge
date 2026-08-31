interface WebMCPToolSchema {
  name: string;
  description: string;
  parameters?: Record<string, unknown>;
  handler?: (params?: Record<string, unknown>) => unknown | Promise<unknown>;
}

interface ModelContext {
  registerTool(tool: WebMCPToolSchema): void;
  unregisterTool(toolName: string): void;
  getTools(): WebMCPToolSchema[];
  callTool(toolName: string, params?: Record<string, unknown>): Promise<unknown>;
}

interface Navigator {
  modelContext: ModelContext;
}
