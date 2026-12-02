import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";
import { firstOrCreateUser } from "@/lib/users/first-or-create";

/**
 * Login via Authentik (SSO da MundPay) — configuração completa.
 *
 * Estende src/auth.config.ts: a cada login o usuário é vinculado à tabela `users`
 * (firstOrCreate) pelo `sub` do Authentik.
 *
 * Para pegar o usuário da aplicação use `requireUser()` de "@/lib/users".
 * O proxy (src/proxy.ts) NÃO importa este arquivo — usa só auth.config.ts.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, account, profile }) {
      // `account`/`profile` só existem no momento do login
      if (account && profile?.sub) {
        if (!profile.email) throw new Error("Conta do Authentik sem e-mail.");
        const user = await firstOrCreateUser({
          authentikId: profile.sub,
          email: profile.email,
          name: profile.name,
        });
        token.userId = user.id;
        token.authentikId = profile.sub;
        // Guardado (criptografado no cookie) para o logout no Authentik
        token.idToken = account.id_token ?? undefined;
      }
      return token;
    },
  },
});
