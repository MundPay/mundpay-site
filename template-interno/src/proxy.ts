import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

/**
 * Protege todas as páginas: quem não está logado vai para /login.
 * (No Next 16 o antigo "middleware" se chama "proxy".)
 *
 * Usa só a configuração leve (auth.config.ts), sem banco — não importe "@/auth"
 * nem "@/lib/*" aqui.
 */
const { auth } = NextAuth(authConfig);
export default auth;

export const config = {
  matcher: [
    // Tudo, exceto: rotas do login, /login, healthcheck e internos do Next (_next/*)
    "/((?!api/auth|api/health|login|_next|favicon.ico).*)",
  ],
};
