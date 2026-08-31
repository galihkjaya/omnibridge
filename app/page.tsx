import { ArrowRight, BookOpen } from "lucide-react";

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
    </main>
  );
}
