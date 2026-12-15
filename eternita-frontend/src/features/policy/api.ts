import { apiRequest } from "../../lib/api-client";

export type ActivePolicy = { policyId: string; policyText: string; status: string; compiledFacts?: unknown; compiledPolicy?: { defaultMode?: string }; [key: string]: unknown } | null;

export function getActivePolicy(idToken: string) {
  return apiRequest<ActivePolicy>("/policies/active", { idToken });
}

export function savePolicy(idToken: string, policyText: string, policyId?: string) {
  return apiRequest<{ policyId: string; policyText: string; status: string; compiledFacts?: unknown; compiledPolicy?: { defaultMode?: string } }>(policyId ? `/policies/${encodeURIComponent(policyId)}` : "/policies", {
    method: policyId ? "PATCH" : "POST", idToken, body: { policyText },
  });
}
