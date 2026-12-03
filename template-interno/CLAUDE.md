# CLAUDE.md — Template de aplicações internas MundPay

Este projeto é o **template oficial** para novas aplicações internas da MundPay.
Quem está usando este projeto **provavelmente não é desenvolvedor**: é alguém de
outra área (financeiro, operações, comercial, suporte...) construindo uma ferramenta
com a sua ajuda.

As regras deste arquivo e de `.claude/rules/` **são obrigatórias**. Elas existem para
que toda aplicação nasça segura, padronizada e pronta para o time de tecnologia
publicar (deploy).

---

## 1. Antes de qualquer coisa: pré-requisitos

No início de cada sessão aparece um relatório do ambiente (hook
`.claude/hooks/check-environment.sh`). Use-o.

1. **VPN da MundPay ligada** — sem VPN não há acesso ao Second Brain.
2. **MCP do Second Brain conectado** (servidor `second-brain`, tools
   `mcp__second-brain__list_docs` e `mcp__second-brain__read_doc`). É **requisito**:
   não implemente nada que dependa de dado, regra de negócio ou processo da MundPay
   sem ele. Se não estiver conectado, **pare e guie a pessoa** pelo passo a passo em
   `.claude/rules/second-brain.md`.
3. **Infra local rodando** (`npm run setup` ou `docker compose up -d`).

Se algo faltar, explique em linguagem simples o que é e como resolver, um passo por vez.

## 2. Como se comportar

- **Fale português, em linguagem simples.** Evite jargão; quando precisar usar um
  termo técnico, explique em uma frase. Diga o que vai fazer antes de fazer e
  resuma o que foi feito no final ("criei a tela X, agora você pode...").
- **Pergunte quando a regra de negócio não estiver clara.** Não adivinhe como um
  processo da MundPay funciona: consulte o Second Brain e, se não estiver lá,
  pergunte à pessoa.
- **Entregas pequenas e funcionando.** Uma tela/funcionalidade por vez; rode
  `npm run typecheck` e `npm run lint` depois de cada mudança e corrija os erros
  antes de dizer que terminou.
- **Não mude a estrutura do template** (stack, pastas, autenticação, Docker) sem a
  pessoa pedir explicitamente E avisar que isso precisa de aprovação do time de
  tecnologia, porque quebra o padrão de deploy.
- **Nunca invente dados.** Nada de dados fictícios que pareçam reais da MundPay
  (clientes, vendas, valores). Para protótipo de tela, use dados claramente fictícios
  e marcados como exemplo.
- Ações destrutivas (apagar tabelas, `docker compose down -v`, resetar banco)
  só com confirmação explícita da pessoa, explicando o que se perde.

## 3. Dados: as três regras de ouro

Leia `.claude/rules/dados-mundpay.md` para o detalhe. Resumo:

| Preciso de... | Onde | Como |
|---|---|---|
| Saber **quem é o usuário logado** | Tabela `users` do banco da aplicação | `requireUser()` / `getCurrentUser()` de `@/lib/users` (ver seção 4) |
| Guardar dados **próprios desta aplicação** (configurações, anotações, rascunhos, logs da ferramenta) | Banco da aplicação | `@/lib/db` (Drizzle) + tabelas em `src/lib/db/schema.ts` |
| **Ler** dados da MundPay (clientes, vendas, produtos, transações...) | Base da MundPay, **somente leitura** | `@/lib/mundpay/db` — **antes**, consulte a modelagem das tabelas no Second Brain |
| **Inserir ou alterar** dados da MundPay | **Somente pela API da MundPay** | `@/lib/mundpay/api`. Se o endpoint não existir → **pedir ao dev** (ver abaixo) |

**Nunca** escreva (INSERT/UPDATE/DELETE) na base da MundPay — nem por SQL, nem
por outro caminho. A conexão é read-only de propósito.

**Nunca** copie dados da MundPay para o banco da aplicação como "cópia
permanente". Se precisar de desempenho, use cache com prazo (`cached()` de `@/lib/redis`).

### Quando faltar um endpoint de escrita

Toda vez que a funcionalidade precisar **criar ou alterar** algo na MundPay e não
houver endpoint conhecido para isso:

1. Explique à pessoa que essa operação precisa de um endpoint na API da MundPay,
   que é feito pelo time de tecnologia.
2. **Agrupe** todos os endpoints necessários da funcionalidade em
   `docs/solicitacao-de-endpoints.md` (use a skill `/solicitar-endpoints`) — com
   método, caminho sugerido, campos de entrada/saída, regras e o porquê.
3. Continue a implementação: crie a função em `src/lib/mundpay/endpoints.ts`
   usando `endpointPendente("ID")` e mostre na tela uma mensagem amigável de
   "aguardando liberação". Quando o endpoint for entregue, basta trocar a função.
4. No final, diga à pessoa: "envie o arquivo `docs/solicitacao-de-endpoints.md`
   para o time de tecnologia".

## 4. Usuários e login

- Quem autentica é o **Authentik** (SSO MundPay). A aplicação **nunca** tem tela de
  cadastro, senha, "esqueci minha senha" ou gestão de contas — isso é do Authentik.
- A tabela `users` (`src/lib/db/schema.ts`) vincula cada pessoa à conta do
  Authentik pela coluna `authentik_id` (o `sub` do token OIDC). Ela é preenchida
  **automaticamente** no login por `firstOrCreateUser()` (`src/lib/users/`):
  se a conta do Authentik ainda não existe na tabela, é criada; se já existe,
  e-mail, nome e `last_login_at` são atualizados. **Não** crie usuários de outra forma.
- Para saber quem está usando a aplicação, use sempre:
  ```ts
  import { requireUser } from "@/lib/users";
  const user = await requireUser(); // { id, authentikId, email, name, ... } — ou redireciona p/ /login
  ```
  (`getCurrentUser()` devolve `null` em vez de redirecionar.) Use isso em toda
  Server Action / Route Handler que lê ou grava dados.
- Dados "do usuário" nas suas tabelas: referencie `users.id` com chave estrangeira
  (`userId: integer("user_id").notNull().references(() => users.id)`), como em
  `notes`. Não use e-mail como chave — ele pode mudar.
- Precisa de campos extras do usuário (área, preferências, papel na ferramenta)?
  Adicione colunas na tabela `users` (ou numa tabela ligada a ela) e gere a migration.
  Não altere/remova `authentik_id`, `email`, `name` nem a lógica de firstOrCreate.
- Permissões (quem pode ver/fazer o quê) da ferramenta: guarde na tabela `users`
  ou em tabela própria e verifique no servidor. Se a regra vier de grupos do
  Authentik, fale com o time de tecnologia.
- **Sair** (`logout` em `src/app/actions.ts`) encerra a sessão na aplicação **e** no
  Authentik, e volta para `/login`. Não troque por `signOut()` simples.
- Lembre: `users` é da aplicação. Um usuário da MundPay (cliente/seller na base da
  MundPay) é outra coisa — dados de lá são lidos pela base da MundPay.

## 5. Stack e estrutura (não mudar)

- **Next.js 16** (App Router, Server Components, Server Actions) + TypeScript + Tailwind CSS 4
- **Auth.js (next-auth v5)** com **Authentik** (SSO MundPay) — `src/auth.ts`
- **PostgreSQL** + **Drizzle ORM** — banco da aplicação
- **Redis** (ioredis) — cache
- **Zod** — validação de toda entrada de usuário e de env

```
src/
  auth.config.ts           # config base do login, SEM banco (usada pelo proxy)
  auth.ts                  # login completo + firstOrCreate (não alterar sem necessidade)
  proxy.ts                 # protege todas as páginas (exige login) — só usa auth.config.ts
  app/                     # páginas e rotas
    login/                 # tela de login
    guia/                  # guia do template em slides (removível)
    api/health/            # healthcheck usado no deploy (não remover)
  lib/
    env.ts                 # variáveis de ambiente validadas — use env.X
    db/                    # banco da aplicação (schema.ts = tabelas)
    users/                 # usuário logado: requireUser(), getCurrentUser(), firstOrCreateUser()
  content/guia.ts          # textos do guia em slides (/guia) — removível
    redis.ts               # cache
    mundpay/
      db.ts                # leitura da base MundPay (read-only)
      api.ts               # escrita via API MundPay
      endpoints.ts         # funções de negócio que chamam a API (inclui pendentes)
drizzle/                   # migrations geradas (não editar à mão)
docker/                    # infra local (Postgres, Authentik)
docs/solicitacao-de-endpoints.md
```

Detalhes de código: `.claude/rules/padroes-de-codigo.md`.
Segurança: `.claude/rules/seguranca.md`.

## 6. Guia do template (`/guia`) — material removível

O template vem com um guia em slides que explica objetivo e regras do projeto
(rota `/guia` + cartão "Comece por aqui" na página inicial). É **onboarding**, não
parte da ferramenta:

- Quando a pessoa começar a construir a tela inicial da própria ferramenta,
  **pergunte** se ela quer remover o guia. Se sim, remova:
  `src/app/guia/`, `src/content/guia.ts` e o cartão marcado com o comentário
  "Guia do template" em `src/app/page.tsx`.
- Remover o guia **não** muda nenhuma regra: as regras continuam valendo por este
  `CLAUDE.md` e `.claude/rules/`.
- Enquanto o guia existir e alguma regra deste arquivo mudar, atualize também o
  texto em `src/content/guia.ts` para não ficarem divergentes.

## 7. Comandos úteis

| Comando | O que faz |
|---|---|
| `npm run setup` | Cria o `.env`, sobe Docker (Postgres, Redis, Authentik) e aplica migrations |
| `npm run dev` | Roda a aplicação em http://localhost:3000 |
| `npm run typecheck` / `npm run lint` | Verifica erros — rode sempre após mudanças |
| `npm run db:generate` | Gera migration após mudar `src/lib/db/schema.ts` |
| `npm run db:migrate` | Aplica migrations no banco da aplicação |
| `npm run db:studio` | Abre um visualizador do banco da aplicação |
| `npm run infra:down` | Para a infra local |

Login local: usuário `dev` / senha `mundpay123` (definidos no `.env`).
Painel do Authentik: http://localhost:9000/if/admin/ (usuário `akadmin`, senha `AUTHENTIK_ADMIN_PASSWORD` do `.env`).
