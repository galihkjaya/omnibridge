import ArchDiagram from "@/components/ArchDiagram";
import { ArrowRight, BookOpen, Network, Cpu, Shield } from "lucide-react";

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

export default function Home() {
  return (
    <main className="min-h-screen">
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
    </main>
  );
}
