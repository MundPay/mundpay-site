import { logFormEvent } from "@/lib/forms/log";
import { randomUUID } from "node:crypto";
import { getBridgeContactConfig } from "@/lib/bridge/config";
import { bridgeContactSchema } from "@/lib/bridge/contact-schema";
import { sendBridgeContact } from "@/lib/bridge/contact-service";
import { verifyBridgeTurnstile } from "@/lib/bridge/turnstile";
import { getFormConfig } from "@/lib/forms/config";
import { applyFormRateLimit, enforceFormOrigin, FormRequestError, readFormJson } from "@/lib/forms/http";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const requestId = randomUUID();
  const headers = new Headers({ "X-Request-Id": requestId, "Cache-Control": "no-store" });
  const respond = (status: number, body: object) => Response.json(body, { status, headers });

  try {
    const config = getFormConfig();
    enforceFormOrigin(request, config.origins);
    applyFormRateLimit("bridge-contact", request, headers, config);

    const parsed = bridgeContactSchema.safeParse(await readFormJson(request, config.bodyLimit));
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

    const { turnstileToken, ...contact } = parsed.data;
    if (!contact.website) {
      const settings = getBridgeContactConfig();
      await verifyBridgeTurnstile(turnstileToken, settings.verification);
      await sendBridgeContact(contact, settings.email, requestId);
    }
    return respond(202, { success: true });
  } catch (error) {
    if (error instanceof FormRequestError) {
      if (error.status >= 500) logFormEvent("warn", "[bridge-contact] Submission failed", { requestId, code: error.code });
      return respond(error.status, { success: false, error: { code: error.code, message: error.message } });
    }
    logFormEvent("error", "[bridge-contact] Unexpected failure", { requestId });
    return respond(500, { success: false, error: { code: "INTERNAL_ERROR", message: "Internal server error" } });
  }
}
