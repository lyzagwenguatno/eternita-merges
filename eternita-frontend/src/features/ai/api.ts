import { apiRequest } from "../../lib/api-client";

export type AskResult = {
  answer: string;
  status: "success" | "denied" | "error";
  error?: { code: string; message: string } | null;
  citations: string[];
  selectedEntryIds: string[];
  accessLevels: Record<string, string>;
};

export function askBackend(idToken: string, ownerUid: string, question: string) {
  return apiRequest<AskResult>("/ai/ask", {
    method: "POST", idToken, body: { ownerUid, question },
  });
}
