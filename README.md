# OmniBridge — Cross-Tab WebMCP State Orchestrator & Hardware Action Firewall

OmniBridge transforms static web pages into **client-side WebMCP environments**. It
synchronizes active context across multiple browser tabs, enforces a dynamic state
machine over the tool registry, and gates high-stakes agent actions behind
**WebAuthn hardware passkeys** — all with zero cloud infrastructure.

Built for **The WebMCP Challenge 2026** (OpenAI & Chrome API Standard).

---

## Problem Statement & Business Impact

- **Universal form/dispute fatigue.** Claiming a flight-delay refund means
  copy-pasting context between tabs, re-entering claim IDs, and re-validating
  policy terms across portals. OmniBridge bridges that context automatically.
- **Zero-cloud privacy.** Every piece of context, tool invocation, and policy
  check runs 100% in the browser. No user data ever leaves the device.
- **$0 backend AI execution infrastructure.** Because the model context,
  tool registry, and state orchestration all run client-side, platforms get the
  full agent experience without provisioning or paying for backend AI hosting.

---

## WebMCP Architecture

```
┌────────────────────┐        ┌──────────────────────────┐
│  Multi-Tab Contexts │        │  Browser Windows (N tabs) │
│  BroadcastChannel   │◄──────►│  omnibridge_state_sync    │
│  omnibridge_state_  │        │  real-time tab + log sync │
│  sync               │        └────────────┬─────────────┘
└─────────┬──────────┘                     │
          │ navigator.modelContext          │
          ▼                                 ▼
┌─────────────────────────────────────────────────────────┐
│             WebMCP Tool Registry (client-side)           │
│  registerTool / unregisterTool / getTools / callTool     │
└───────────────┬─────────────────────────────────────────┘
                │ JSON-RPC payload
                ▼
┌────────────────────┐        ┌──────────────────────────┐
│  State Engine       │        │  WebAuthn Hardware Gate   │
│  Phase 1 Discovery  │        │  execute_payout_claim     │
│  Phase 2 Evidence   │───────►│  biometric sign-off via    │
│  Phase 3 Execution  │        │  navigator.credentials.get │
└────────────────────┘        └──────────────────────────┘
```

The flow: `[ Multi-Tab Contexts ] ➔ [ navigator.modelContext ] ➔
[ State Engine Filter ] ➔ [ WebAuthn Hardware Gate ]`

### Core Tools

| Tool | Phase | Description |
| --- | --- | --- |
| `extract_page_context` | 1 — Discovery | Extracts structured text, form schemas, and metadata from an active tab. |
| `validate_policy_claim` | 2 — Evidence Validation | Cross-references claim facts against passenger protection policy terms. |
| `stage_payout_claim` | 2 — Evidence Validation | Pre-fills and stages the payout claim form in client UI state. |
| `execute_payout_claim` | 3 — Hardware Execution | Executes final refund submission — **passkey-gated**. |

---

## How to Test (Judges Guide)

### Method A — Native ChatGPT Desktop (Recommended)

1. Open the live URL in **ChatGPT Desktop** (or any WebMCP-enabled Chrome build).
2. OmniBridge detects the native `navigator.modelContext` and executes with zero setup.
3. Run the agent steps from `/app`.

### Method B — Bring Your Own Key

1. Open the live URL in a standard browser.
2. Click **Bring Your Own Key** in the top navigation.
3. Paste an OpenAI API key into the password field and click **Save Session Key**.
   Keys are stored strictly in `sessionStorage` and never transmitted externally.

### Method C — Built-In Agent Simulator (No Keys Required)

1. Open `/app`.
2. Click **Step 1: Extract Context**, **Step 2: Validate Policy**, then
   **Step 3: Trigger Passkey Gate** in the Agent Simulator panel.
3. When the **Hardware Biometric Sign-Off** modal appears, choose
   **TouchID / Passkey Confirm** to simulate a passkey assertion (falls back to a
   simulated verified token when no passkey is enrolled) or **Cancel Action** to
   see the rejection path.
4. Open `/app` in a **second browser tab** and watch the state machine, audit
   logs, and agent chat synchronize in real time via `BroadcastChannel`.

---

## Tech Stack & Local Setup

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** (dark, Linear/Vercel-style design system)
- **Zustand** (global state) + **BroadcastChannel** (cross-tab sync)
- **WebAuthn** (`navigator.credentials`) — native browser API, no third-party SDK
- **lucide-react** icons

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # zero-error static export → ./out
```

---

## Repository Layout

```
app/                    # App Router pages (/, /app)
components/             # Navbar, PasskeyModal, AgentChat, Simulator, Inspector, Terminal
hooks/                  # useWebMCP
lib/security/           # passkeyGate.ts (WebAuthn interceptor)
lib/sync/               # useCrossTabSync.ts (BroadcastChannel)
lib/webmcp/             # polyfill, tools, stateEngine
store/                  # useAppStore (Zustand)
```

---

## Security Notes

- Tool calls that can move money (`execute_payout_claim`) are wrapped by a
  WebAuthn interceptor at the `navigator.modelContext.callTool` chokepoint.
- Execution is blocked until an explicit biometric approval resolves, then the
  call is released with a `PASSKEY-VERIFIED` signed token.
- Cancellations are rejected and written to the audit terminal as
  `{ status: "cancelled", reason: "Biometric sign-off rejected by user" }`.
