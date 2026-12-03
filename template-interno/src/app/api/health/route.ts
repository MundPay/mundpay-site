import { sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { redis } from "@/lib/redis";

export const dynamic = "force-dynamic";

// Healthcheck usado no deploy: GET /api/health → 200 se Postgres e Redis respondem.
export async function GET() {
  const checks: Record<string, "ok" | "erro"> = {};

  try {
    await db.execute(sql`select 1`);
    checks.postgres = "ok";
  } catch {
    checks.postgres = "erro";
  }

  try {
    await redis.ping();
    checks.redis = "ok";
  } catch {
    checks.redis = "erro";
  }

  const healthy = Object.values(checks).every((v) => v === "ok");
  return Response.json({ status: healthy ? "ok" : "erro", checks }, { status: healthy ? 200 : 503 });
}
