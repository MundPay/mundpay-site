import "server-only";
import postgres from "postgres";
import { env } from "@/lib/env";

/**
 * Conexão SOMENTE LEITURA com a base da MundPay.
 *
 * REGRAS (ver CLAUDE.md):
 *  - Use apenas SELECT. INSERT/UPDATE/DELETE são bloqueados pela própria conexão
 *    (default_transaction_read_only) — escrita em dados da MundPay é SEMPRE pela API
 *    (src/lib/mundpay/api.ts).
 *  - Antes de escrever a query, consulte a modelagem das tabelas no Second Brain (MCP).
 *  - Sempre filtre e limite (WHERE / LIMIT). Nada de `SELECT *` em tabelas grandes.
 *  - Para consultas repetidas/pesadas, use `cached()` de "@/lib/redis".
 *
 * Exemplo:
 *   import { mundpayDb } from "@/lib/mundpay/db";
 *   const sql = mundpayDb();
 *   const rows = await sql`select id, name from products where id = ${id} limit 1`;
 *   // Valores entram por ${...} — o driver escapa (protege contra SQL injection).
 */

const globalForMundpay = globalThis as unknown as { mundpaySql?: postgres.Sql };

export function isMundpayDbConfigured(): boolean {
  return !!env.MUNDPAY_DATABASE_URL;
}

export function mundpayDb(): postgres.Sql {
  if (!env.MUNDPAY_DATABASE_URL) {
    throw new Error(
      "MUNDPAY_DATABASE_URL não configurada. Peça a URL de leitura da base da MundPay ao time de tecnologia e coloque no .env.",
    );
  }
  globalForMundpay.mundpaySql ??= postgres(env.MUNDPAY_DATABASE_URL, {
    max: 5,
    idle_timeout: 30,
    connection: {
      application_name: "mundpay-template-app",
      default_transaction_read_only: true,
      statement_timeout: 15000,
    },
  });
  return globalForMundpay.mundpaySql;
}
