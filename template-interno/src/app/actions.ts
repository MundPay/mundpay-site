"use server";

import { getToken } from "next-auth/jwt";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { signOut } from "@/auth";
import { db } from "@/lib/db";
import { env } from "@/lib/env";
import { notes } from "@/lib/db/schema";
import { requireUser } from "@/lib/users";

// Exemplo de Server Action gravando no banco DA APLICAÇÃO, vinculado ao usuário.
const noteSchema = z.object({ content: z.string().trim().min(1).max(500) });

export async function addNote(formData: FormData) {
  const user = await requireUser();

  const parsed = noteSchema.safeParse({ content: formData.get("content") });
  if (!parsed.success) return;

  await db.insert(notes).values({ content: parsed.data.content, userId: user.id });
  revalidatePath("/");
}

/**
 * Sai da aplicação E do Authentik (logout completo).
 * Depois o Authentik redireciona de volta para /login.
 */
export async function logout() {
  const appUrl = env.AUTH_URL.replace(/\/$/, "");
  const issuer = env.AUTH_AUTHENTIK_ISSUER.replace(/\/?$/, "/");

  const token = await getToken({
    req: { headers: await headers() },
    secret: env.AUTH_SECRET,
    secureCookie: appUrl.startsWith("https://"),
  });

  await signOut({ redirect: false });

  if (!token?.idToken) redirect("/login");

  const endSession = new URL("end-session/", issuer);
  endSession.searchParams.set("id_token_hint", token.idToken);
  endSession.searchParams.set("post_logout_redirect_uri", `${appUrl}/login`);
  redirect(endSession.toString());
}
