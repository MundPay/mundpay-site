# Padrões de código

## Next.js
- Este projeto usa **Next.js 16**, que tem mudanças em relação a versões antigas.
  Na dúvida sobre uma API, consulte a documentação local em
  `node_modules/next/dist/docs/` antes de escrever o código.
- App Router. Páginas são **Server Components** por padrão; use `"use client"` só
  para interatividade (estado, eventos) e mantenha esses componentes pequenos.
- Mutações via **Server Actions** (`"use server"`), com `requireUser()` + validação Zod +
  `revalidatePath()` ao final. Route Handlers (`app/api/...`) só quando precisar de
  uma URL de API (ex.: integração externa, download).
- Next 16: `params` e `searchParams` são `Promise` — use `await`.
- Proteção de rotas fica em `src/proxy.ts` (não criar `middleware.ts`).
- **O proxy só pode importar `src/auth.config.ts`.** Nunca importe `@/auth`,
  `@/lib/*`, banco ou Redis no proxy nem no `auth.config.ts` — além de pesar em
  toda requisição, isso faz a página recarregar sem parar no `npm run dev`.

## Organização
- Páginas: `src/app/<rota>/page.tsx`. Componentes da rota ao lado
  (`src/app/<rota>/_components/`). Componentes compartilhados em `src/components/`.
- Acesso a dados nunca direto na página: crie funções em
  - `src/lib/db/` → banco da aplicação
  - `src/lib/mundpay/queries/` → leitura da MundPay
  - `src/lib/mundpay/endpoints.ts` → escrita via API
- Variáveis de ambiente sempre por `env` de `@/lib/env`.

## Estilo
- TypeScript estrito; sem `any` (use tipos ou `unknown` + Zod).
- Tailwind para estilos; interface em português; layout responsivo e simples.
- Nomes de variáveis/funções em inglês ou português, mas consistente no arquivo.
- Datas/valores para o usuário: `toLocaleString("pt-BR")`; valores monetários da
  MundPay normalmente vêm em **centavos** — confirme no Second Brain e formate com
  `Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })`.
- Trate erros com mensagens amigáveis na tela; detalhes técnicos só no log do servidor.

## Antes de dizer "pronto"
1. `npm run typecheck`
2. `npm run lint`
3. Se mexeu em tabelas: `npm run db:generate && npm run db:migrate`
4. Teste a tela em `npm run dev` (ou peça à pessoa para testar) e explique como.

## Deploy (o time de tecnologia publica)
- Não altere `Dockerfile`, `docker-compose.yml`, `src/auth.ts`, `src/proxy.ts`,
  `api/health` sem necessidade e aprovação.
- Tudo que muda entre ambientes vai em variável de ambiente.
- Não adicione serviços novos (outro banco, fila, storage) sem falar com o time de
  tecnologia — explique à pessoa que isso precisa de aprovação de infra.
