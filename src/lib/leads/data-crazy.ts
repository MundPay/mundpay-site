import "server-only";
import { z } from "zod";
import type { CrmConfiguration } from "./config";
import type { Lead, Manager } from "./lead-schema";

const idSchema = z.object({ id: z.string().min(1) });
const searchSchema = z.object({
  data: z.array(idSchema.extend({ phone: z.string().optional(), rawPhone: z.string().optional() })),
});

export class CrmError extends Error {
  constructor(readonly unavailable = false) {
    super(unavailable ? "CRM temporarily unavailable" : "CRM request failed");
  }
}

function parseJson(body: string): unknown {
  try {
    return JSON.parse(body) as unknown;
  } catch {
    throw new CrmError();
  }
}

export async function sendLeadToDataCrazy(lead: Lead, manager: Manager, config: CrmConfiguration) {
  const { stageId, attendantId } = config.targets[manager];

  async function request(path: string, body?: object) {
    const signal = AbortSignal.timeout(config.timeoutMs);
    try {
      const response = await fetch(config.apiUrl + path, {
        method: body ? "POST" : "GET",
        headers: {
          authorization: "Bearer " + config.apiToken,
          "content-type": "application/json",
        },
        body: body ? JSON.stringify(body) : undefined,
        cache: "no-store",
        redirect: "error",
        signal,
      });
      if (!response.ok) {
        void response.body?.cancel().catch(() => undefined);
        throw new CrmError(response.status === 429);
      }
      return await response.text();
    } catch (error) {
      if (error instanceof CrmError) throw error;
      throw new CrmError(!signal.aborted);
    }
  }

  async function findLead() {
    const query = new URLSearchParams({ searchType: "phone", search: lead.whatsapp, take: "20" });
    const result = searchSchema.safeParse(parseJson(await request("/api/v1/leads?" + query)));
    if (!result.success) throw new CrmError();
    const digits = (value: string) => value.replace(/\D/g, "");
    return result.data.data.find(({ rawPhone, phone }) => digits(rawPhone ?? phone ?? "") === digits(lead.whatsapp))?.id;
  }

  let leadId = await findLead();
  if (!leadId) {
    const created = await request("/api/v1/leads", {
      name: lead.name,
      phone: lead.whatsapp,
      email: lead.email,
      source: lead.source,
      attendant: { id: attendantId },
    });
    if (created.trim()) {
      const result = idSchema.safeParse(parseJson(created));
      if (result.success) leadId = result.data.id;
    }

    if (!leadId) {
      for (const delayMs of [0, 100, 250]) {
        if (delayMs) await new Promise((resolve) => setTimeout(resolve, delayMs));
        leadId = await findLead();
        if (leadId) break;
      }
    }
  }
  if (!leadId) throw new CrmError();

  const business = await request("/api/v1/businesses", { leadId, stageId, attendantId });
  if (!idSchema.safeParse(parseJson(business)).success) throw new CrmError();

  return { leadId };
}
