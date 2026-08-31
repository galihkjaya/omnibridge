import { ensurePolyfill } from "@/lib/webmcp/polyfill";
import { useAppStore } from "@/store/useAppStore";

export const GATED_TOOL = "execute_payout_claim";
export const GATED_SIGNED_TOKEN = "PASSKEY-VERIFIED-0x992";

let pending: ((approved: boolean) => void) | null = null;

export function approveGate(approved: boolean) {
  pending?.(approved);
  pending = null;
}

async function webAuthnAssert(): Promise<string | null> {
  const challenge = crypto.getRandomValues(new Uint8Array(32));
  try {
    const credential = await navigator.credentials.get({
      publicKey: {
        challenge,
        rpId: window.location.hostname,
        timeout: 30000,
        userVerification: "required",
        allowCredentials: [],
      },
    });
    return credential ? credential.id : null;
  } catch {
    return null;
  }
}

let installed = false;

export function installPasskeyGate() {
  if (installed) return;
  installed = true;

  const ctx = ensurePolyfill();
  const originalCallTool = ctx.callTool.bind(ctx);

  // ponytail: real WebAuthn has no RP credential-registration server in a static demo,
  // so assertion falls back to a simulated token when no passkey is enrolled. Swap
  // webAuthnAssert for a server-backed registration flow when deploying for real.
  try {
    ctx.callTool = async (toolName, params) => {
    if (toolName !== GATED_TOOL) return originalCallTool(toolName, params);

    const { addAuditLog, setPasskeyGate } = useAppStore.getState();
    setPasskeyGate({ open: true, tool: GATED_TOOL });
    addAuditLog({
      event: "passkey_required",
      method: GATED_TOOL,
      payload: { message: "Hardware biometric sign-off pending" },
    });

    const approved = await new Promise<boolean>((resolve) => {
      pending = resolve;
    });
    setPasskeyGate({ open: false, tool: null });

    if (!approved) {
      const denied = { status: "cancelled", reason: "Biometric sign-off rejected by user" };
      addAuditLog({ event: "rejected", method: GATED_TOOL, payload: denied });
      throw denied;
    }

    const credentialId = await webAuthnAssert();
    addAuditLog({
      event: "passkey_approved",
      method: GATED_TOOL,
      payload: { signed_token: GATED_SIGNED_TOKEN, credential: credentialId ?? "simulated-fallback" },
    });

    const result = (await originalCallTool(toolName, {
      ...params,
      signed_token: GATED_SIGNED_TOKEN,
    })) as Record<string, unknown>;

    return { ...result, signed_token: GATED_SIGNED_TOKEN };
  };
  } catch (err) {
    // Native WebMCP may expose read-only methods; skip wrapping and log.
    console.warn("passkey gate skipped — callTool is read-only on native modelContext.", err);
  }
}
