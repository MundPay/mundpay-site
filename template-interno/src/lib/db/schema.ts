import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Tabelas do banco DA APLICAÇÃO (não da MundPay).
 *
 * Para criar/alterar uma tabela:
 *   1. edite este arquivo
 *   2. rode `npm run db:generate`  (gera a migration em /drizzle)
 *   3. rode `npm run db:migrate`   (aplica no banco)
 */

/**
 * Usuários da aplicação — vínculo com a conta do Authentik.
 *
 * Criado automaticamente no primeiro login (firstOrCreate em src/lib/users/first-or-create.ts).
 * NÃO crie usuários manualmente nem peça senha: quem autentica é o Authentik.
 * Para guardar algo "do usuário", referencie `users.id` (ver `notes.userId`).
 */
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  /** `sub` do token OIDC do Authentik — identificador estável da conta. */
  authentikId: text("authentik_id").notNull().unique(),
  email: text("email").notNull(),
  name: text("name"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }).notNull().defaultNow(),
});

export type User = typeof users.$inferSelect;

// Exemplo — pode apagar quando criar as suas tabelas.
export const notes = pgTable("notes", {
  id: serial("id").primaryKey(),
  content: text("content").notNull(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
