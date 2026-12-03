import "server-only";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { users, type User } from "@/lib/db/schema";
import { firstOrCreateUser } from "./first-or-create";

/**
 * Usuário da aplicação vinculado à conta do Authentik.
 *
 * Em páginas / Server Actions / Route Handlers use:
 *   const user = await requireUser();   // redireciona para /login se não logado
 *   const user = await getCurrentUser(); // ou null
 *
 * `user.id` é o ID na tabela `users` — use-o como chave estrangeira nas suas tabelas.
 */

export { firstOrCreateUser };

/** Usuário logado (ou null). Cacheado por requisição. */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const session = await auth();
  const authentikId = session?.user?.authentikId;
  if (!authentikId || !session.user?.email) return null;

  const [user] = await db.select().from(users).where(eq(users.authentikId, authentikId)).limit(1);
  if (user) return user;

  // Sessão válida mas sem registro (ex.: tabela recriada) → cria agora.
  return firstOrCreateUser({ authentikId, email: session.user.email, name: session.user.name });
});

/** Usuário logado; se não houver, manda para /login. */
export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
