import "server-only";
import { z } from "zod";

/**
 * Variáveis de ambiente do servidor, validadas.
 * Use sempre `env.X` em vez de `process.env.X` — assim um erro de configuração
 * aparece com uma mensagem clara em vez de quebrar em outro lugar.
 *
 * Nunca importe este arquivo em componentes "use client".
 */
const schema = z.object({
  // Login (Auth.js + Authentik)
  AUTH_SECRET: z.string().min(1),
  AUTH_URL: z.string().url().default("http://localhost:3000"),
  AUTH_AUTHENTIK_ISSUER: z.string().url(),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
  // Base da MundPay (somente leitura) — opcional até o time de tecnologia fornecer
  MUNDPAY_DATABASE_URL: z.string().url().optional().or(z.literal("")),
  // API da MundPay (escrita) — opcional até o time de tecnologia fornecer
  MUNDPAY_API_URL: z.string().url().optional().or(z.literal("")),
  MUNDPAY_API_KEY: z.string().optional(),
});

let cached: z.infer<typeof schema> | undefined;

function load() {
  if (cached) return cached;
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join(".")}: ${i.message}`)
      .join("\n");
    throw new Error(
      `Variáveis de ambiente inválidas. Confira seu arquivo .env (modelo em .env.example):\n${issues}`,
    );
  }
  cached = parsed.data;
  return cached;
}

// Validação "preguiçosa": só roda quando alguma variável é lida (não quebra o build).
export const env = new Proxy({} as z.infer<typeof schema>, {
  get: (_, key: string) => load()[key as keyof z.infer<typeof schema>],
});
