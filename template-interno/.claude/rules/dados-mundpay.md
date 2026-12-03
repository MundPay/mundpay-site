# Dados da MundPay — leitura, escrita e pedidos de endpoint

## 1. Leitura → base da MundPay (read-only)

- Use **somente** `mundpayDb()` de `@/lib/mundpay/db`, e apenas em código de
  servidor (Server Components, Server Actions, Route Handlers).
- Variável: `MUNDPAY_DATABASE_URL`. Se estiver vazia, peça à pessoa para solicitar
  a URL de leitura ao time de tecnologia. Não tente outra conexão.
- **Antes de escrever a query**, leia a modelagem da tabela no Second Brain
  (`.claude/rules/second-brain.md`). Use os nomes exatamente como documentados.
- Escreva SQL explícito e parametrizado:
  ```ts
  const sql = mundpayDb();
  const rows = await sql`
    select id, name, created_at
    from products
    where seller_id = ${sellerId}
    order by created_at desc
    limit 50
  `;
  ```
  - Sempre `${valor}` para parâmetros (nunca concatenar strings → SQL injection).
  - Liste as colunas (sem `select *`), filtre (`where`) e limite (`limit`). A base é
    de produção: consultas sem filtro em tabelas grandes derrubam desempenho.
  - Agregações pesadas/relatórios: use `cached(chave, segundos, fn)` de `@/lib/redis`.
- Respeite dados sensíveis: não exiba CPF/CNPJ completos, dados de cartão, tokens,
  senhas, chaves. Mostre só o necessário para a tarefa, mascarado quando possível.
- Coloque as consultas em funções nomeadas em `src/lib/mundpay/queries/*.ts`
  (ex.: `queries/produtos.ts`), não espalhadas pelas páginas.

## 2. Escrita → somente pela API da MundPay

- Qualquer **INSERT, UPDATE, DELETE** ou ação que mude estado na MundPay
  (criar, aprovar, cancelar, estornar, editar...) é feita **somente** pela API, via
  `mundpayApi()` de `@/lib/mundpay/api`.
- Variáveis: `MUNDPAY_API_URL` e `MUNDPAY_API_KEY`. Se vazias, peça à pessoa para
  solicitar ao time de tecnologia.
- **Proibido**: escrever na base da MundPay por SQL, criar outra conexão com
  permissão de escrita, chamar serviços internos sem ser pela API, ou "simular" a
  escrita salvando no banco da aplicação como se fosse da MundPay.
- Para operações que não podem duplicar (criar algo, cobrar, estornar), envie
  `idempotencyKey` (um UUID gerado uma vez por operação).
- Funções de negócio que chamam a API ficam em `src/lib/mundpay/endpoints.ts`.

## 3. Endpoint não existe → pedir ao dev

Este é o fluxo esperado (não é um erro — é como o processo funciona):

1. **Identifique** todas as operações de escrita que a funcionalidade precisa.
   Consulte no Second Brain se já existe endpoint para cada uma.
2. **Agrupe** as que faltam em `docs/solicitacao-de-endpoints.md` (skill
   `/solicitar-endpoints`). Um pedido bem feito tem, para cada endpoint:
   - ID curto (`EP-001`), nome e **para que serve** (contexto de negócio);
   - método e caminho sugeridos (`POST /v1/...`);
   - corpo de entrada (campos, tipos, obrigatoriedade, validações);
   - resposta esperada e erros previstos;
   - tabelas da MundPay afetadas (segundo a modelagem do Second Brain);
   - regras de negócio e permissões (quem pode executar);
   - se precisa de idempotência.
   Agrupe por funcionalidade, para o dev receber **um pedido completo** em vez de
   vários pedidos soltos.
3. **Continue a implementação** sem esperar:
   ```ts
   // src/lib/mundpay/endpoints.ts
   export async function aprovarSaque(input: AprovarSaqueInput) {
     return endpointPendente("EP-001"); // trocar por mundpayApi(...) quando o endpoint existir
   }
   ```
   Na tela, trate `EndpointPendenteError` mostrando "Esta ação aguarda liberação
   do time de tecnologia" — a pessoa consegue ver e testar todo o resto.
4. **Avise a pessoa** ao final: quais endpoints foram pedidos e que ela deve
   enviar `docs/solicitacao-de-endpoints.md` ao time de tecnologia.
5. Quando o dev entregar, atualize o status no documento para `entregue` e troque
   `endpointPendente(...)` pela chamada real.

## 4. Banco da aplicação

- `@/lib/db` (Drizzle) guarda **só dados próprios desta ferramenta**: preferências,
  anotações internas, filas de trabalho da ferramenta, histórico de uso etc.
- Pode referenciar IDs da MundPay (ex.: `mundpay_product_id`), mas **não** duplicar
  cadastros/valores da MundPay como fonte de verdade.
- Mudou `src/lib/db/schema.ts`? Rode `npm run db:generate` e `npm run db:migrate`.
  Nunca edite arquivos em `drizzle/` à mão.
