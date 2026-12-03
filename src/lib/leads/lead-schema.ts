import "server-only";
import { z } from "zod";

const collapseSpaces = (value: string) => value.trim().replace(/\s+/g, " ");

const name = z.string().transform(collapseSpaces);
const contactFields = {
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  whatsapp: z.string().trim().regex(/^\+[1-9]\d{7,14}$/, "WhatsApp must use international E.164 format"),
  submittedAt: z.iso.datetime().optional(),
};

const campaignLeadSchema = z.strictObject({
  ...contactFields,
  name: name.pipe(z.string().min(3).max(120).refine((value) => value.includes(" "), "Name must include first and last name")),
  revenue: z.enum(["up-to-10k", "10k-to-50k", "50k-to-200k", "200k-to-1m", "above-1m"]),
  platform: z.enum(["hotmart", "kiwify", "perfectpay", "cartpanda", "digistore24", "clickbank", "other"]),
  source: z.literal("lp"),
  language: z.enum(["pt-BR", "en"]),
});

const diagnosticLeadSchema = z.strictObject({
  ...contactFields,
  name: name.pipe(z.string().min(2).max(120)),
  source: z.literal("diagnostic"),
});

export const leadPayloadSchema = z.discriminatedUnion("source", [campaignLeadSchema, diagnosticLeadSchema]);

export type Lead = Omit<z.output<typeof leadPayloadSchema>, "submittedAt"> & { receivedAt: string };
export const managerNames = ["alex", "brenno"] as const;
export type Manager = (typeof managerNames)[number];
