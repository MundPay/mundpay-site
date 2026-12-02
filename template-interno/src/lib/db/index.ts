import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "@/lib/env";
import * as schema from "./schema";

/**
 * Conexão com o banco DA APLICAÇÃO (Postgres do docker-compose).
 * Leitura e escrita liberadas — são dados deste sistema.
 *
 * Exemplo:
 *   import { db } from "@/lib/db";
 *   import { notes } from "@/lib/db/schema";
 *   const rows = await db.select().from(notes);
 *   await db.insert(notes).values({ content: "oi", userId: user.id }); // user = await requireUser()
 */

type Db = ReturnType<typeof drizzle<typeof schema>>;

// Reaproveita a conexão entre recarregamentos do `npm run dev`.
const globalForDb = globalThis as unknown as { appDb?: Db };

function createDb(): Db {
  const client = postgres(env.DATABASE_URL, { max: 10 });
  return drizzle(client, { schema });
}

export const db: Db = new Proxy({} as Db, {
  get(_, prop) {
    globalForDb.appDb ??= createDb();
    return Reflect.get(globalForDb.appDb, prop);
  },
});

export { schema };
