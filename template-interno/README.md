# MundPay — Template de aplicação interna

Ponto de partida para criar ferramentas internas da MundPay com a ajuda do Claude Code.
Já vem com **login MundPay (Authentik)**, **banco de dados**, **cache**, conexão de
**leitura** com a base da MundPay, cliente da **API** da MundPay e regras para a IA
trabalhar dentro do padrão da empresa.

## O que você precisa ter instalado

- [Node.js 20+](https://nodejs.org)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (ou Docker + Compose)
- [Claude Code](https://claude.com/claude-code)
- **VPN da MundPay** (WireGuard) configurada
- **Token do Second Brain**: peça ao time de tecnologia (é pessoal e vale 90 dias)

## Começando um projeto novo

```bash
# 1. Copie o template para a pasta do seu projeto
git clone <url-deste-template> minha-ferramenta
cd minha-ferramenta
rm -rf .git && git init

# 2. Instale e suba tudo (cria o .env, sobe Postgres/Redis/Authentik e o banco)
npm install
npm run setup

# 3. Rode a aplicação
npm run dev
```

Abra http://localhost:3000 e entre com **usuário `dev` / senha `mundpay123`**.

> Na primeira vez o Authentik demora ~1 minuto para ficar pronto.

## Conectando o Second Brain (obrigatório)

O Claude consulta o **Second Brain** para conhecer as tabelas, processos e regras
da MundPay. Sem ele, a IA não deve implementar nada que envolva dados da empresa.

1. Ligue a **VPN** da MundPay.
2. Coloque seu token numa variável de ambiente (no perfil do seu terminal):
   ```bash
   export SECOND_BRAIN_MCP_TOKEN="seu-token"
   ```
   Feche e abra o terminal.
3. Abra o Claude Code na pasta do projeto (`claude`) e aprove o servidor
   `second-brain`. Confira com `/mcp`.

O arquivo `.mcp.json` já está configurado — você não precisa editá-lo.

## Login e usuários

O login é feito pelo **Authentik** (SSO MundPay). No primeiro acesso de uma pessoa,
a aplicação cria automaticamente o registro dela na tabela `users`, vinculado à
conta do Authentik (`authentik_id`). Nos acessos seguintes, nome, e-mail e último
login são atualizados. Botão **Sair** encerra a sessão na aplicação e no Authentik.

## Como os dados funcionam

| Preciso... | Como | Configuração |
|---|---|---|
| Guardar dados **desta ferramenta** | Banco da aplicação (`src/lib/db`) | Já funciona localmente |
| **Ler** dados da MundPay | Base MundPay, só leitura (`src/lib/mundpay/db.ts`) | `MUNDPAY_DATABASE_URL` — peça ao time de tecnologia |
| **Criar/alterar** dados da MundPay | API MundPay (`src/lib/mundpay/api.ts`) | `MUNDPAY_API_URL` e `MUNDPAY_API_KEY` — peça ao time de tecnologia |

Se a sua ferramenta precisar alterar algo na MundPay e ainda não existir um
endpoint para isso, o Claude monta o pedido em
[`docs/solicitacao-de-endpoints.md`](docs/solicitacao-de-endpoints.md). Envie esse
arquivo ao time de tecnologia. Enquanto isso, o resto da ferramenta continua sendo
construído.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run setup` | Prepara tudo (`.env`, Docker, banco) |
| `npm run dev` | Roda a aplicação em modo desenvolvimento |
| `npm run typecheck` / `npm run lint` | Verifica erros no código |
| `npm run db:generate` / `npm run db:migrate` | Cria/aplica mudanças nas tabelas |
| `npm run db:studio` | Visualiza o banco da aplicação |
| `npm run infra:down` | Desliga Postgres/Redis/Authentik |

## Endereços locais

| Serviço | Endereço |
|---|---|
| Aplicação | http://localhost:3000 |
| Authentik (admin) | http://localhost:9000/if/admin/ — usuário `akadmin`, senha em `AUTHENTIK_ADMIN_PASSWORD` |
| Postgres (banco da aplicação) | `localhost:5432` |
| Redis | `localhost:6379` |
| Healthcheck | http://localhost:3000/api/health |

## Estrutura

```
src/
  auth.ts               login (Auth.js + Authentik)
  proxy.ts              exige login em todas as páginas
  app/                  páginas (login, inicial, api/health)
  lib/
    env.ts              variáveis de ambiente validadas
    db/                 banco da aplicação (Drizzle) — schema.ts = tabelas
    users.ts            usuário logado (firstOrCreate com a conta do Authentik)
    redis.ts            cache
    mundpay/            base MundPay (leitura), API (escrita), endpoints pendentes
docker/                 configuração local de Postgres e Authentik
docs/                   pedido de endpoints para o time de tecnologia
CLAUDE.md, .claude/     regras e skills da IA
```

## Deploy

A aplicação gera uma imagem Docker (`Dockerfile`) que aplica as migrations ao
iniciar e expõe `/api/health`. O time de tecnologia publica e fornece as variáveis
de produção (Authentik de produção, banco, Redis, base e API da MundPay).

Variáveis de login em produção: `AUTH_SECRET`, `AUTH_URL`, `AUTH_AUTHENTIK_ID`,
`AUTH_AUTHENTIK_SECRET`, `AUTH_AUTHENTIK_ISSUER` — a aplicação só precisa apontar
para elas.
