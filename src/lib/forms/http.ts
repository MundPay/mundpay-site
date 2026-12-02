import "server-only";
import { isIP } from "node:net";

export class FormRequestError extends Error {
  constructor(readonly status: number, readonly code: string, message: string) {
    super(message);
  }
}

type FormName = "leads" | "bridge-contact";
type RateWindow = { expiresAt: number; attempts: Map<string, number> };
const processState = globalThis as typeof globalThis & {
  mundpayFormRateWindows?: Partial<Record<FormName, RateWindow>>;
};

export function applyFormRateLimit(
  form: FormName,
  request: Request,
  headers: Headers,
  { windowMs, maxRequests, trustedIpHeader }: { windowMs: number; maxRequests: number; trustedIpHeader?: string },
) {
  const trustedIp = trustedIpHeader ? request.headers.get(trustedIpHeader)?.trim() : undefined;
  const address = trustedIp && isIP(trustedIp) ? trustedIp : "direct";
  const now = Date.now();
  const windows = processState.mundpayFormRateWindows ??= {};
  const previous = windows[form];
  const window = previous && previous.expiresAt > now
    ? previous
    : { expiresAt: now + windowMs, attempts: new Map<string, number>() };
  windows[form] = window;

  const count = (window.attempts.get(address) ?? 0) + 1;
  window.attempts.set(address, count);
  const remaining = Math.max(maxRequests - count, 0);
  const seconds = Math.ceil((window.expiresAt - now) / 1000);
  headers.set("RateLimit", '"' + form + '"; r=' + remaining + "; t=" + seconds);
  headers.set("RateLimit-Policy", '"' + form + '"; q=' + maxRequests + "; w=" + Math.ceil(windowMs / 1000));
  if (count <= maxRequests) return;

  headers.set("Retry-After", String(seconds));
  throw new FormRequestError(429, "RATE_LIMITED", "Too many requests");
}

export function enforceFormOrigin(request: Request, allowedOrigins: string[]) {
  const origin = request.headers.get("origin");
  if (!origin) return;
  const url = new URL(request.url);
  const host = request.headers.get("host");
  const sameOrigin = origin === url.origin || (host && origin === url.protocol + "//" + host);
  if (!sameOrigin && !allowedOrigins.includes(origin)) {
    throw new FormRequestError(403, "CORS_FORBIDDEN", "Origin is not allowed");
  }
}

export async function readFormJson(request: Request, byteLimit: number): Promise<unknown> {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    throw new FormRequestError(415, "UNSUPPORTED_MEDIA_TYPE", "Content-Type must be application/json");
  }
  const tooLarge = () => new FormRequestError(413, "PAYLOAD_TOO_LARGE", "Request body is too large");
  if (Number(request.headers.get("content-length")) > byteLimit) throw tooLarge();

  const reader = request.body?.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    if (reader) {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > byteLimit) {
          await reader.cancel().catch(() => undefined);
          throw tooLarge();
        }
        text += decoder.decode(value, { stream: true });
      }
    }
    text += decoder.decode();
    if (!/^[\s]*[\[{]/.test(text)) throw new SyntaxError();
    return JSON.parse(text) as unknown;
  } catch (error) {
    if (error instanceof FormRequestError) throw error;
    throw new FormRequestError(400, "INVALID_JSON", "Malformed JSON body");
  } finally {
    reader?.releaseLock();
  }
}
