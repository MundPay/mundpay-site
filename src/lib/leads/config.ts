import "server-only";
import { z } from "zod";
import { getFormConfig } from "@/lib/forms/config";
import type { Manager } from "./lead-schema";

const statePathSchema = z.string().trim().min(1).default("./data/assignment-state.json");
const timeoutSchema = z.coerce.number().int().positive().max(60_000).default(10_000);
const mockSchema = z.enum(["true", "false"]).default("true");

const crmSchema = z.object({
  DATACRAZY_API_URL: z.url({ protocol: /^https?$/ }),
  DATACRAZY_API_TOKEN: z.string().trim().min(1),
  DATACRAZY_ALEX_ATTENDANT_ID: z.string().trim().min(1),
  DATACRAZY_ALEX_STAGE_ID: z.string().trim().min(1),
  DATACRAZY_BRENNO_ATTENDANT_ID: z.string().trim().min(1),
  DATACRAZY_BRENNO_STAGE_ID: z.string().trim().min(1),
  DATACRAZY_TIMEOUT_MS: timeoutSchema,
});

export type AssignmentTarget = { attendantId: string; stageId: string };
export type CrmConfiguration = {
  apiUrl: string;
  apiToken: string;
  timeoutMs: number;
  targets: Record<Manager, AssignmentTarget>;
};

export function getAssignmentStatePath() {
  return statePathSchema.parse(process.env.ASSIGNMENT_STATE_PATH);
}

export function getLeadConfig() {
  return { ...getFormConfig(), mock: mockSchema.parse(process.env.DATACRAZY_MOCK) === "true" };
}

export function getCrmConfiguration(): CrmConfiguration {
  const env = crmSchema.parse(process.env);

  return {
    apiUrl: env.DATACRAZY_API_URL.replace(/\/+$/, ""),
    apiToken: env.DATACRAZY_API_TOKEN,
    timeoutMs: env.DATACRAZY_TIMEOUT_MS,
    targets: {
      alex: { attendantId: env.DATACRAZY_ALEX_ATTENDANT_ID, stageId: env.DATACRAZY_ALEX_STAGE_ID },
      brenno: { attendantId: env.DATACRAZY_BRENNO_ATTENDANT_ID, stageId: env.DATACRAZY_BRENNO_STAGE_ID },
    },
  };
}
