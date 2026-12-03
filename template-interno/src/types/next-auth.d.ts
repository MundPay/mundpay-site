import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface User {
    /** ID do usuário na tabela `users` da aplicação */
    id?: string;
    /** `sub` da conta no Authentik */
    authentikId?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId?: number;
    authentikId?: string;
    idToken?: string;
  }
}
