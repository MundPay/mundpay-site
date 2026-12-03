import "server-only";
import { z } from "zod";

const sizeUnits = { b: 1, kb: 1024, mb: 1024 * 1024 } as const;
const trustedHeaderSchema = z.string().toLowerCase().regex(/^[a-z0-9-]+$/).optional();
const formSchema = z.object({
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(60_000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().int().positive().default(10),
  REQUEST_BODY_LIMIT: z.string().toLowerCase().regex(/^\d+(?:b|kb|mb)$/).default("20kb"),
  CORS_ALLOWED_ORIGINS: z.string().default(""),
});

export function getFormConfig() {
  const env = formSchema.parse(process.env);
  const unit = env.REQUEST_BODY_LIMIT.replace(/^\d+/, "") as keyof typeof sizeUnits;
  return {
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    maxRequests: env.RATE_LIMIT_MAX_REQUESTS,
    bodyLimit: parseInt(env.REQUEST_BODY_LIMIT, 10) * sizeUnits[unit],
    origins: env.CORS_ALLOWED_ORIGINS.split(",").map((origin) => origin.trim()).filter(Boolean),
    trustedIpHeader: trustedHeaderSchema.parse(process.env.FORMS_TRUSTED_IP_HEADER ?? process.env.LEADS_TRUSTED_IP_HEADER),
  };
}
