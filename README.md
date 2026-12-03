# Site institucional da Mundpay

Aplicação Next.js com App Router. O ambiente local usa Node.js 22.

## Desenvolvimento local

```bash
npm ci
npm run setup
npm run dev
```

Abra http://localhost:3000. A home é pública. `npm run setup` cria o `.env` a partir de `.env.example` quando ele ainda não existe. O site pode rodar localmente sem login, Docker, banco de dados ou cache.

## Variáveis do ambiente

Preencha o `.env` da raiz usando o [`.env.example`](.env.example). Use `VITE_TURNSTILE_SITE_KEY` do Vite para preencher `TURNSTILE_SITE_KEY`. Se configurava `VITE_SITE_URL`, use `SITE_URL`, que é o endereço público usado no SEO. Os formulários usam a origem da página e dispensam `VITE_API_URL`. O Next define `NODE_ENV` e a porta é escolhida no comando que inicia o preview.

O Google Tag Manager usa `GTM_CONTAINER_ID`. Deixe o campo vazio para manter o tracking desligado no preview.

## Sitemap e roteamento

O Next gera os arquivos públicos [sitemap.xml](src/app/sitemap.ts) e [robots.txt](src/app/robots.ts) nas mesmas URLs do Vite. O sitemap mantém as URLs e prioridades institucionais. O robots lista também o sitemap do Marketplace.

As regras de roteamento do Vite estão integradas ao Next. [next.config.ts](next.config.ts) encaminha as páginas e o sitemap do Marketplace ao serviço de pedidos preservando o endereço do site. Também encaminha a API, as imagens do Marketplace e os arquivos em `/_next/static/` ausentes no build local. O [proxy](src/proxy.ts) aplica `X-Robots-Tag` à Bridge nos idiomas suportados. O App Router resolve as páginas institucionais e o 404.

## Verificações

```bash
npm run lint
npm run typecheck
npm test
```

`npm test` roda o build e os testes HTTP em portas temporárias, com serviços simulados e sem usar credenciais reais. Para alterações na interface, siga o [guia de fidelidade visual e validação](docs/fidelidade-e-validacao.md).

`GET /api/health` verifica se o diretório do rodízio de leads pode ser lido e gravado.

## Captação de leads

A barra da home e os CTAs da `/lp` usam `POST /api/leads`. O padrão local é `DATACRAZY_MOCK=true`, com o rodízio de uma instância gravado em `data/assignment-state.json`. O arquivo guarda apenas o próximo atendente. `ASSIGNMENT_STATE_PATH` permite indicar outro diretório local.

O limite é de 10 requisições por minuto por padrão. Sem um cabeçalho de IP confiável, o limite é compartilhado pelo processo. `FORMS_TRUSTED_IP_HEADER` deve ser usado somente quando o proxy de entrada sobrescreve esse cabeçalho com o IP do cliente.

## Template interno

`template-interno/` guarda o código e as instruções originais do template, incluindo Authentik, login, usuários, Redis, conectores internos e telas de exemplo. O App Router carrega as rotas em `src/app/`. A configuração local de Docker e Drizzle do template também fica arquivada. O Dockerfile e os arquivos de migração que ele referencia ficaram na raiz para revisão na etapa de deploy.

O Second Brain continua disponível para tarefas de desenvolvimento que envolvam dados, regras de negócio ou a API interna da Mundpay.

## Formulário da Bridge

Copie para o ambiente as opções da Bridge em .env.example. A chave pública TURNSTILE_SITE_KEY é enviada ao navegador pela página da Bridge. O token é validado no servidor antes de enviar a mensagem pelo Resend. Informe os hostnames do site que hospeda o widget, sem porta, caminho ou protocolo. Cada formulário tem seu próprio limite de requisições.
