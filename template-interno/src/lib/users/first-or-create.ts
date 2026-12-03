import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { users, type User } from "@/lib/db/schema";

export type AuthentikProfile = {
  authentikId: string;
  email: string;
  name?: string | null;
};

/**
 * firstOrCreate: devolve o usuário vinculado ao `authentikId`; se não existir, cria.
 * Se já existir, atualiza e-mail/nome (podem mudar no Authentik) e o último login.
 * Chamado automaticamente a cada login (src/auth.ts).
 */
export async function firstOrCreateUser(profile: AuthentikProfile): Promise<User> {
  const now = new Date();
  const data = { email: profile.email, name: profile.name ?? null };

  // 1. First: já existe? atualiza dados do perfil e último login.
  const [existing] = await db
    .update(users)
    .set({ ...data, lastLoginAt: now, updatedAt: now })
    .where(eq(users.authentikId, profile.authentikId))
    .returning();
  if (existing) return existing;

  // 2. OrCreate: não existe → cria. `onConflictDoNothing` cobre dois logins simultâneos.
  const [created] = await db
    .insert(users)
    .values({ authentikId: profile.authentikId, ...data, lastLoginAt: now })
    .onConflictDoNothing({ target: users.authentikId })
    .returning();
  if (created) return created;

  const [raced] = await db.select().from(users).where(eq(users.authentikId, profile.authentikId)).limit(1);
  return raced;
}
