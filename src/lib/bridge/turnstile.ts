import "server-only";
import { z } from "zod";
import { FormRequestError } from "@/lib/forms/http";
import type { getBridgeContactConfig } from "./config";

type VerificationConfig = ReturnType<typeof getBridgeContactConfig>["verification"];

const verificationSchema = z.object({
  success: z.boolean(),
  hostname: z.string().optional(),
  action: z.string().optional(),
  "error-codes": z.array(z.string()).optional(),
});

const serviceErrors = new Set(["missing-input-secret", "invalid-input-secret", "internal-error"]);

export async function verifyBridgeTurnstile(token: string, config: VerificationConfig) {
  const unavailable = () => new FormRequestError(503, "TURNSTILE_UNAVAILABLE", "Verification unavailable");
  let result: z.infer<typeof verificationSchema>;
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: config.TURNSTILE_SECRET_KEY, response: token }),
      signal: AbortSignal.timeout(config.TURNSTILE_TIMEOUT_MS),
      cache: "no-store",
      redirect: "error",
    });
    if (!response.ok) {
      void response.body?.cancel().catch(() => undefined);
      throw unavailable();
    }
    result = verificationSchema.parse(await response.json());
  } catch {
    throw unavailable();
  }
  if (result["error-codes"]?.some((code) => serviceErrors.has(code))) throw unavailable();
  if (!result.success || result.action !== "bridge_contact" || !result.hostname
      || !config.TURNSTILE_ALLOWED_HOSTNAMES.includes(result.hostname.toLowerCase())) {
    throw new FormRequestError(403, "TURNSTILE_REJECTED", "Verification failed. Please try again.");
  }
}
