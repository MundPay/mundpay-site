import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/lib/db";
import { notes, users } from "@/lib/db/schema";
import { isMundpayApiConfigured } from "@/lib/mundpay/api";
import { isMundpayDbConfigured } from "@/lib/mundpay/db";
import { redis } from "@/lib/redis";
import { requireUser } from "@/lib/users";
import { addNote, logout } from "./actions";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Usuário da tabela `users` (criado no primeiro login — firstOrCreate)
  const user = await requireUser();

  // Exemplo Redis: contador de visitas
  const visits = await redis.incr("example:home-visits");

  // Exemplo Postgres (banco da aplicação): últimas anotações
  const latestNotes = await db
    .select({ id: notes.id, content: notes.content, createdAt: notes.createdAt, author: users.name, authorEmail: users.email })
    .from(notes)
    .innerJoin(users, eq(notes.userId, users.id))
    .orderBy(desc(notes.createdAt))
    .limit(5);

  const status = [
    { label: "Login (Authentik)", ok: true, hint: "Conectado" },
    { label: "Banco da aplicação (Postgres)", ok: true, hint: "Conectado" },
    { label: "Cache (Redis)", ok: true, hint: `${visits} visitas nesta página` },
    {
      label: "Base MundPay (leitura)",
      ok: isMundpayDbConfigured(),
      hint: isMundpayDbConfigured() ? "Configurada" : "Falta MUNDPAY_DATABASE_URL no .env",
    },
    {
      label: "API MundPay (escrita)",
      ok: isMundpayApiConfigured(),
      hint: isMundpayApiConfigured() ? "Configurada" : "Falta MUNDPAY_API_URL / MUNDPAY_API_KEY no .env",
    },
  ];

  return (
    <main className="mx-auto max-w-3xl p-6 sm:p-10">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-zinc-500">Bem-vindo(a),</p>
          <h1 className="text-2xl font-semibold">{user.name ?? user.email}</h1>
          <p className="text-sm text-zinc-500">
            {user.email} · usuário #{user.id}
          </p>
        </div>
        <form action={logout}>
          <button className="rounded-lg border border-zinc-300 px-3 py-2 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800">
            Sair
          </button>
        </form>
      </header>

      {/* Guia do template — remover junto com src/app/guia e src/content/guia.ts */}
      <Link
        href="/guia"
        className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 hover:border-emerald-400 dark:border-emerald-900 dark:bg-emerald-950/40 dark:hover:border-emerald-700"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            Comece por aqui
          </p>
          <p className="mt-1 font-medium">Como funciona este template</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Objetivo, regras de dados, Second Brain, login e segurança — em 9 slides.
          </p>
        </div>
        <span className="shrink-0 text-sm font-medium text-emerald-700 dark:text-emerald-400">Ver guia →</span>
      </Link>

      <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="font-medium">Status das conexões</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {status.map((s) => (
            <li key={s.label} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${s.ok ? "bg-emerald-500" : "bg-amber-500"}`} />
                {s.label}
              </span>
              <span className="text-right text-zinc-500">{s.hint}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="font-medium">Exemplo: anotações (banco da aplicação)</h2>
        <form action={addNote} className="mt-4 flex gap-2">
          <input
            name="content"
            required
            maxLength={500}
            placeholder="Escreva uma anotação…"
            className="flex-1 rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
          />
          <button className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900">
            Salvar
          </button>
        </form>
        <ul className="mt-4 divide-y divide-zinc-100 text-sm dark:divide-zinc-800">
          {latestNotes.length === 0 && <li className="py-2 text-zinc-500">Nenhuma anotação ainda.</li>}
          {latestNotes.map((n) => (
            <li key={n.id} className="py-2">
              <p>{n.content}</p>
              <p className="text-xs text-zinc-500">
                {n.author ?? n.authorEmail} · {n.createdAt.toLocaleString("pt-BR")}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
