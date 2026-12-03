import type { NextAuthConfig } from "next-auth";
import Authentik from "next-auth/providers/authentik";

/**
 * Configuração BASE do login — leve, sem acesso a banco.
 *
 * É usada pelo src/proxy.ts (que roda em toda requisição) e estendida em
 * src/auth.ts (que adiciona o vínculo com a tabela `users`).
 * NÃO importe banco, Redis ou "@/lib/*" aqui: isso quebra o proxy
 * (em dev causa refresh infinito da página).
 *
 * Credenciais vêm do .env: AUTH_AUTHENTIK_ID, AUTH_AUTHENTIK_SECRET,
 * AUTH_AUTHENTIK_ISSUER, AUTH_SECRET.
 */
export const authConfig = {
  providers: [Authentik],
  pages: {
    signIn: "/login",
  },
  session: { strategy: "jwt" },
  callbacks: {
    // Usado pelo proxy: sem sessão → manda para /login
    authorized({ auth }) {
      return !!auth?.user;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.userId ?? "");
        session.user.authentikId = token.authentikId;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
