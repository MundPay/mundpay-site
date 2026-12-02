import "server-only";
import { logFormEvent } from "@/lib/forms/log";
import { createHash } from "node:crypto";
import { ensureAssignmentStorage, readNextManager, saveNextManager } from "./assignment-state";
import type { CrmConfiguration } from "./config";
import { sendLeadToDataCrazy } from "./data-crazy";
import type { Lead } from "./lead-schema";

const processState = globalThis as typeof globalThis & { mundpayLeadQueue?: Promise<void> };

export function assignLead(lead: Lead, requestId: string, statePath: string, crm?: CrmConfiguration) {
  const previous = processState.mundpayLeadQueue ?? Promise.resolve();
  const assignment = previous.then(async () => {
    await ensureAssignmentStorage(statePath);
    const manager = await readNextManager(statePath);
    const result = crm
      ? await sendLeadToDataCrazy(lead, manager, crm)
      : { leadId: "mock_" + createHash("sha256").update(requestId).digest("hex").slice(0, 20) };

    await saveNextManager(statePath, manager === "alex" ? "brenno" : "alex");
    logFormEvent("info", "[leads] Assignment completed", { requestId, manager, mode: crm ? "real" : "mock" });
    return result;
  });

  processState.mundpayLeadQueue = assignment.then(() => undefined, () => undefined);
  return assignment;
}
