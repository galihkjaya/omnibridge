"use client";

import { Fingerprint, ShieldCheck, X } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { approveGate } from "@/lib/security/passkeyGate";

const PAYOUT_DETAILS = [
  { label: "Action", value: "execute_payout_claim()", mono: true },
  { label: "Destination", value: "IBAN DE89 3704 0044 0532 0130 00", mono: true },
  { label: "Amount", value: "€600.00 EUR", mono: false },
  { label: "Security Level", value: "WebAuthn L3 Hardware Gated", mono: false },
];

export default function PasskeyModal() {
  const gate = useAppStore((s) => s.passkeyGate);
  if (!gate.open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
      <div className="w-full max-w-md rounded-xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Fingerprint className="h-5 w-5 text-emerald-400" />
            <h2 className="text-lg font-semibold text-white">
              🔑 Hardware Biometric Sign-Off Required
            </h2>
          </div>
          <button
            onClick={() => approveGate(false)}
            className="rounded p-1 text-neutral-500 transition hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="text-sm leading-relaxed text-neutral-400">
          OmniBridge Agent is requesting authorization to submit a €600 compensation
          payout claim to your verified banking destination.
        </p>
        <div className="mt-5 overflow-hidden rounded-lg border border-neutral-800">
          {PAYOUT_DETAILS.map((row, i) => (
            <div
              key={row.label}
              className={`flex items-center justify-between bg-neutral-950/60 px-4 py-3 ${
                i > 0 ? "border-t border-neutral-800/60" : ""
              }`}
            >
              <span className="text-xs text-neutral-500">{row.label}</span>
              <span className={`text-xs text-neutral-200 ${row.mono ? "font-mono" : "font-medium"}`}>
                {row.value}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            onClick={() => approveGate(false)}
            className="text-xs font-medium text-neutral-400 transition hover:text-white"
          >
            Cancel Action
          </button>
          <button
            onClick={() => approveGate(true)}
            className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-emerald-400"
          >
            <Fingerprint className="h-4 w-4" />
            TouchID / Passkey Confirm
          </button>
        </div>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-neutral-600">
          <ShieldCheck className="h-3 w-3" />
          Zero-cloud. Biometric assertion never leaves this device.
        </p>
      </div>
    </div>
  );
}
