import { ArrowRight, Layers, Shield } from "lucide-react";

const NODES = [
  {
    icon: Layers,
    label: "Multi-Tab Contexts",
    sub: "n browser windows",
    accent: "text-neutral-300 border-neutral-700",
  },
  {
    icon: null,
    label: "navigator.modelContext",
    sub: "WebMCP native bridge",
    accent: "text-emerald-400 border-emerald-500/40",
  },
  {
    icon: null,
    label: "State Engine Filter",
    sub: "phase-gated tool registry",
    accent: "text-amber-400 border-amber-500/40",
  },
  {
    icon: Shield,
    label: "WebAuthn Hardware Gate",
    sub: "passkey biometric sign-off",
    accent: "text-cyan-400 border-cyan-500/40",
  },
];

export default function ArchDiagram() {
  return (
    <div className="flex flex-col items-center gap-3 lg:flex-row lg:justify-center lg:gap-0">
      {NODES.map((node, i) => (
        <div key={node.label} className="flex flex-col items-center lg:flex-row">
          <div
            className={`flex w-56 flex-col items-center gap-1 rounded-lg border bg-neutral-900/60 px-4 py-4 ${node.accent}`}
          >
            {node.icon && <node.icon className="mb-1 h-5 w-5" />}
            <span className="font-mono text-xs font-semibold">{node.label}</span>
            <span className="text-[10px] text-neutral-500">{node.sub}</span>
          </div>
          {i < NODES.length - 1 && (
            <span className="my-2 px-1 text-lg text-neutral-600 lg:my-0 lg:px-3">
              <ArrowRight className="h-4 w-4" />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
