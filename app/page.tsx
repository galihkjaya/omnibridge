import Navbar from "@/components/Navbar";
import ArchDiagram from "@/components/ArchDiagram";
import { ArrowRight, BookOpen, Network, Cpu, Shield, CheckCircle2 } from "lucide-react";

const PILLARS = [
  {
    icon: Network,
    title: "Cross-Tab Context Sync",
    description:
      "Uses the native BroadcastChannel API to bridge navigator.modelContext across separate browser windows in real-time.",
    accent: "text-emerald-400 border-emerald-500/30",
  },
  {
    icon: Cpu,
    title: "State-Machine Tool Rules",
    description:
      "Dynamically registers and unregisters tools as task phases evolve, preventing out-of-order or invalid agent calls.",
    accent: "text-amber-400 border-amber-500/30",
  },
  {
    icon: Shield,
    title: "Passkey Biometric Firewall",
    description:
      "Interceptors halt high-stakes financial or legal tool calls until explicit biometric authorization is granted via WebAuthn.",
    accent: "text-cyan-400 border-cyan-500/30",
  },
];

const SPECS = [
  { method: "registerTool", params: "WebMCPToolSchema", desc: "Registers a client-side tool into the active modelContext." },
  { method: "unregisterTool", params: "toolName: string", desc: "Gates a tool out of the registry as task phases evolve." },
  { method: "getTools", params: "→ WebMCPToolSchema[]", desc: "Inspects the currently registered tool surface." },
  { method: "callTool", params: "(toolName, params)", desc: "Invokes a registered tool and returns structured JSON-RPC output." },
  { method: "BroadcastChannel", params: "'omnibridge_state_sync'", desc: "Native cross-tab channel bridging context and logs." },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Announcement + Hero */}
      <section className="mx-auto max-w-7xl px-6 pt-20 text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/60 px-4 py-1.5 text-xs text-neutral-300">
          <span>✨ Built for The WebMCP Challenge 2026 • OpenAI &amp; Chrome API Standard</span>
        </div>

        <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Stop Copy-Pasting Across Tabs.
          <br />
          <span className="text-emerald-400">Let AI Work Across Your Browser Safely.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">
          OmniBridge transforms static web pages into client-side WebMCP
          environments. Synchronize active context across multiple browser tabs,
          enforce dynamic state machine rules, and gate sensitive agent actions
          behind hardware passkeys.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/app"
            className="flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-emerald-400"
          >
            🚀 Launch Interactive Sandbox
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#architecture"
            className="flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-5 py-3 text-sm font-medium text-neutral-200 transition hover:border-neutral-700 hover:text-white"
          >
            📖 Explore WebMCP Architecture
            <BookOpen className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* 3 Pillar Cards */}
      <section id="features" className="mx-auto max-w-7xl scroll-mt-24 px-6 pt-24">
        <div className="grid gap-6 md:grid-cols-3">
          {PILLARS.map((p) => (
            <div
              key={p.title}
              className={`rounded-xl border bg-neutral-900/60 p-6 ${p.accent}`}
            >
              <p.icon className="mb-4 h-6 w-6" />
              <h3 className="text-base font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture Diagram */}
      <section id="architecture" className="mx-auto max-w-7xl scroll-mt-24 px-6 pt-24">
        <h2 className="mb-8 text-center text-2xl font-semibold">Execution Pipeline</h2>
        <ArchDiagram />
      </section>

      {/* WebMCP Specs */}
      <section id="specs" className="mx-auto max-w-5xl scroll-mt-24 px-6 pb-24 pt-24">
        <h2 className="text-center text-2xl font-semibold">WebMCP Specs</h2>
        <p className="mt-2 text-center text-sm text-neutral-500">
          The client-side modelContext surface OmniBridge polyfills and gates.
        </p>
        <div className="mt-8 overflow-hidden rounded-xl border border-neutral-800">
          {SPECS.map((s) => (
            <div
              key={s.method}
              className="flex flex-col gap-1 border-b border-neutral-800/60 bg-neutral-900/40 px-5 py-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-6"
            >
              <code className="w-52 shrink-0 font-mono text-sm font-medium text-emerald-400">
                {s.method}
              </code>
              <code className="w-64 shrink-0 font-mono text-xs text-neutral-500">
                {s.params}
              </code>
              <span className="flex items-center gap-2 text-sm text-neutral-400">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-neutral-600" />
                {s.desc}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
