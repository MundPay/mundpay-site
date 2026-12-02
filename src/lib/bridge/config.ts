import "server-only";
import { z } from "zod";
import { FormRequestError } from "@/lib/forms/http";

const emailSchema = z.object({
  RESEND_API_KEY: z.string().trim().min(1),
  BRIDGE_CONTACT_FROM: z.email(),
  BRIDGE_CONTACT_TO: z.email(),
  RESEND_TIMEOUT_MS: z.coerce.number().int().min(1).max(30_000).default(10_000),
});

const verificationSchema = z.object({
  TURNSTILE_SECRET_KEY: z.string().trim().min(1),
  TURNSTILE_ALLOWED_HOSTNAMES: z.string().transform((input) => input.split(",").map((host) => host.trim().toLowerCase()).filter(Boolean))
    .pipe(z.array(z.hostname()).min(1)),
  TURNSTILE_TIMEOUT_MS: z.coerce.number().int().min(1).max(10_000).default(5000),
});

export function getBridgeContactConfig() {
  const email = emailSchema.safeParse(process.env);
  if (!email.success) throw new FormRequestError(503, "CONTACT_UNAVAILABLE", "Contact service unavailable");
  const verification = verificationSchema.safeParse(process.env);
  if (!verification.success) throw new FormRequestError(503, "TURNSTILE_UNAVAILABLE", "Verification unavailable");

  return { email: email.data, verification: verification.data };
}
