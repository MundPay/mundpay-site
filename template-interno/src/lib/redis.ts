import "server-only";
import Redis from "ioredis";
import { env } from "@/lib/env";

/**
 * Conexão com o Redis (cache).
 *
 * Exemplos:
 *   import { redis, cached } from "@/lib/redis";
 *   await redis.incr("contador");
 *   const dados = await cached("relatorio:hoje", 60, () => buscarRelatorio());
 */

const globalForRedis = globalThis as unknown as { redis?: Redis };

function getRedis(): Redis {
  globalForRedis.redis ??= new Redis(env.REDIS_URL, { maxRetriesPerRequest: 3 });
  return globalForRedis.redis;
}

export const redis: Redis = new Proxy({} as Redis, {
  get(_, prop) {
    const client = getRedis();
    const value = Reflect.get(client, prop);
    return typeof value === "function" ? value.bind(client) : value;
  },
});

/**
 * Busca no cache; se não tiver, executa `fn`, guarda por `ttlSeconds` e devolve.
 * Ótimo para consultas pesadas na base da MundPay.
 */
export async function cached<T>(
  key: string,
  ttlSeconds: number,
  fn: () => Promise<T>,
): Promise<T> {
  const hit = await redis.get(key);
  if (hit !== null) return JSON.parse(hit) as T;
  const value = await fn();
  await redis.set(key, JSON.stringify(value), "EX", ttlSeconds);
  return value;
}
