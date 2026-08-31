"use client";

import { useState } from "react";
import Link from "next/link";
import { Key, ArrowRight } from "lucide-react";
import APIKeyModal from "@/components/APIKeyModal";

export default function Navbar() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-neutral-800/60 bg-neutral-950/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 text-sm font-semibold">
              <span className="text-lg">🌉</span>
              <span className="text-white">OmniBridge</span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                WebMCP v1.0
              </span>
            </Link>
            <div className="ml-8 hidden items-center gap-6 text-sm text-neutral-400 md:flex">
              <a href="/#features" className="transition hover:text-white">Features</a>
              <a href="/#architecture" className="transition hover:text-white">Architecture</a>
              <a href="/#specs" className="transition hover:text-white">WebMCP Specs</a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 text-xs text-neutral-400 lg:flex">
              <span className="status-pulse" aria-hidden />
              <span>Native WebMCP Ready</span>
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-xs font-medium text-neutral-200 transition hover:border-neutral-700 hover:text-white"
            >
              <Key className="h-3.5 w-3.5" />
              Bring Your Own Key
            </button>
            <Link
              href="/app"
              className="flex items-center gap-2 rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-neutral-950 transition hover:bg-emerald-400"
            >
              Launch Sandbox
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </nav>
      </header>
      <APIKeyModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
