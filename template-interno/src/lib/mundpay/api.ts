import "server-only";
import { env } from "@/lib/env";

/**
 * Cliente da API da MundPay — ÚNICO caminho para INSERIR ou ATUALIZAR dados da MundPay.
 *
 * Se o endpoint que você precisa não existir:
 *   1. NÃO tente escrever direto no banco.
 *   2. Registre o pedido em docs/solicitacao-de-endpoints.md (o Claude ajuda a montar).
 *   3. Envie ao time de tecnologia e, enquanto isso, implemente o resto da tela
 *      chamando a função que vai usar o endpoint (ela fica marcada como pendente).
 *
 * Exemplo:
 *   import { mundpayApi } from "@/lib/mundpay/api";
 *   const result = await mundpayApi<{ id: string }>("/v1/algo", {
 *     method: "POST",
 *     body: { campo: "valor" },
 *   });
 */

export class MundpayApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public body: unknown,
  ) {
    super(message);
    this.name = "MundpayApiError";
  }
}

export function isMundpayApiConfigured(): boolean {
  return !!env.MUNDPAY_API_URL && !!env.MUNDPAY_API_KEY;
}

type Options = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
  /** Para POSTs que não podem duplicar (ex.: criar algo). Envie um UUID. */
  idempotencyKey?: string;
};

export async function mundpayApi<T = unknown>(path: string, options: Options = {}): Promise<T> {
  if (!isMundpayApiConfigured()) {
    throw new Error(
      "API da MundPay não configurada. Peça MUNDPAY_API_URL e MUNDPAY_API_KEY ao time de tecnologia e coloque no .env.",
    );
  }

  const url = new URL(path.replace(/^\//, ""), env.MUNDPAY_API_URL!.replace(/\/?$/, "/"));
  const res = await fetch(url, {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-API-Key": env.MUNDPAY_API_KEY!,
      ...(options.idempotencyKey ? { "Idempotency-Key": options.idempotencyKey } : {}),
      ...options.headers,
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    cache: "no-store",
  });

  const text = await res.text();
  const data = text ? safeJson(text) : null;
  if (!res.ok) {
    throw new MundpayApiError(`API MundPay respondeu ${res.status} em ${path}`, res.status, data);
  }
  return data as T;
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
