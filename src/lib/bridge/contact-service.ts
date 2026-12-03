import "server-only";
import { logFormEvent } from "@/lib/forms/log";
import { Resend } from "resend";
import { FormRequestError } from "@/lib/forms/http";
import type { getBridgeContactConfig } from "./config";
import { buildBridgeContactEmail } from "./contact-email";
import type { BridgeContact } from "./contact-schema";

type EmailConfig = ReturnType<typeof getBridgeContactConfig>["email"];

export async function sendBridgeContact(contact: BridgeContact, config: EmailConfig, requestId: string) {
  const signal = AbortSignal.timeout(config.RESEND_TIMEOUT_MS);
  const timeout = () => new FormRequestError(504, "CONTACT_TIMEOUT", "Email request timed out");

  try {
    const resend = new Resend(config.RESEND_API_KEY);
    const { data, error } = await resend.emails.send({
      from: config.BRIDGE_CONTACT_FROM,
      to: [config.BRIDGE_CONTACT_TO],
      replyTo: contact.email,
      ...buildBridgeContactEmail(contact),
      tags: [{ name: "source", value: "bridge" }],
    }, { idempotencyKey: "bridge-contact/" + contact.submissionId, signal });

    if (signal.aborted) throw timeout();
    if (error || !data?.id) throw new FormRequestError(502, "CONTACT_SEND_FAILED", "Email could not be sent");

    logFormEvent("info", "[bridge-contact] Email accepted", { requestId });
  } catch (error) {
    if (error instanceof FormRequestError) throw error;
    if (signal.aborted) throw timeout();
    throw new FormRequestError(503, "CONTACT_UNAVAILABLE", "Email service unavailable");
  }
}
