import { logFormEvent } from "@/lib/forms/log";
import { randomUUID } from "node:crypto";
import { ZodError } from "zod";
import { getAssignmentStatePath, getCrmConfiguration, getLeadConfig } from "@/lib/leads/config";
import { CrmError } from "@/lib/leads/data-crazy";
import { applyFormRateLimit, enforceFormOrigin, FormRequestError, readFormJson } from "@/lib/forms/http";
import { assignLead } from "@/lib/leads/lead-assignment";
import { leadPayloadSchema } from "@/lib/leads/lead-schema";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const requestId = randomUUID();
  const headers = new Headers({ "X-Request-Id": requestId, "Cache-Control": "no-store" });
  const respond = (status: number, body: object) => Response.json(body, { status, headers });
  const fail = (status: number, code: string, message: string) =>
    respond(status, { success: false, error: { code, message } });

  try {
    const config = getLeadConfig();
    enforceFormOrigin(request, config.origins);
    applyFormRateLimit("leads", request, headers, config);

    const parsed = leadPayloadSchema.safeParse(await readFormJson(request, config.bodyLimit));
    if (!parsed.success) {
      return respond(422, {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid request payload",
          issues: parsed.error.issues.map(({ path, message }) => ({ path: path.join("."), message })),
        },
      });
    }

    const { submittedAt, ...payload } = parsed.data;
    void submittedAt;
    const crm = config.mock ? undefined : getCrmConfiguration();
    const result = await assignLead({ ...payload, receivedAt: new Date().toISOString() }, requestId, getAssignmentStatePath(), crm);
    return respond(201, { success: true, leadId: result.leadId });
  } catch (error) {
    if (error instanceof FormRequestError) return fail(error.status, error.code, error.message);
    if (error instanceof ZodError) {
      logFormEvent("warn", "[leads] Invalid server configuration", { requestId });
      return fail(503, "CRM_UNAVAILABLE", "CRM temporarily unavailable");
    }
    if (error instanceof CrmError) {
      logFormEvent("warn", "[leads] CRM request failed", { requestId, unavailable: error.unavailable });
      return fail(error.unavailable ? 503 : 502, error.unavailable ? "CRM_UNAVAILABLE" : "CRM_FAILURE", error.message);
    }

    logFormEvent("error", "[leads] Assignment failed", { requestId });
    return fail(500, "INTERNAL_ERROR", "Internal server error");
  }
}
