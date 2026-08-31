import { ensurePolyfill } from "@/lib/webmcp/polyfill";

export const extractPageContext: WebMCPToolSchema = {
  name: "extract_page_context",
  description: "Extracts structured text, form schemas, and metadata from an active browser tab.",
  parameters: {
    type: "object",
    properties: {
      tab_id: { type: "string", description: "Active browser tab identifier." },
    },
    required: ["tab_id"],
  },
  handler: () => ({
    status: "success",
    domain: "airline-portal.com",
    claim_id: "CLM-9082",
    delay_minutes: 225,
  }),
};

export const validatePolicyClaim: WebMCPToolSchema = {
  name: "validate_policy_claim",
  description:
    "Cross-references extracted claim facts against official passenger protection policy terms.",
  parameters: {
    type: "object",
    properties: {
      claim_id: { type: "string", description: "Claim identifier from extraction." },
      policy_code: { type: "string", description: "Passenger protection policy code." },
    },
    required: ["claim_id", "policy_code"],
  },
  handler: () => ({
    status: "eligible",
    tier: "EU261-Category-A",
    compensation_eur: 600,
  }),
};

export const stagePayoutClaim: WebMCPToolSchema = {
  name: "stage_payout_claim",
  description: "Pre-fills and stages the payout claim form inside client UI state.",
  parameters: {
    type: "object",
    properties: {
      amount: { type: "number", description: "Compensation amount in EUR." },
      account_iban: { type: "string", description: "Destination bank IBAN." },
    },
    required: ["amount", "account_iban"],
  },
  handler: () => ({
    status: "staged",
    message: "Form populating complete. Hardware sign-off required.",
  }),
};

export const executePayoutClaim: WebMCPToolSchema = {
  name: "execute_payout_claim",
  description: "Executes final submission of compensation refund to banking destination.",
  parameters: {
    type: "object",
    properties: {
      signed_token: { type: "string", description: "Hardware passkey signed authorization token." },
    },
    required: ["signed_token"],
  },
  handler: () => ({
    status: "executed",
    transaction_id: "TXN-881920",
  }),
};

export const TOOLS = [extractPageContext, validatePolicyClaim, stagePayoutClaim, executePayoutClaim];

export function registerAllTools() {
  const ctx = ensurePolyfill();
  TOOLS.forEach((tool) => ctx.registerTool(tool));
  return ctx.getTools();
}
