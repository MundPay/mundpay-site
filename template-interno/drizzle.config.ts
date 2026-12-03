import "dotenv/config";
import { defineConfig } from "drizzle-kit";

// Migrations do banco DA APLICAÇÃO. Nunca aponte para a base da MundPay.
export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL! },
});
