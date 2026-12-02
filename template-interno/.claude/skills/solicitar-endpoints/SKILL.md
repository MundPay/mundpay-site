---
name: solicitar-endpoints
description: Monta ou atualiza o pedido de endpoints da API MundPay (docs/solicitacao-de-endpoints.md) quando uma funcionalidade precisa criar ou alterar dados da MundPay e o endpoint não existe. Use sempre que identificar uma operação de escrita sem endpoint disponível, ou quando a pessoa pedir para revisar/enviar os pedidos ao time de tecnologia.
---

# Solicitar endpoints à API MundPay

Escrita em dados da MundPay só acontece pela API (ver `.claude/rules/dados-mundpay.md`).
Quando o endpoint não existe, o dev responsável precisa criá-lo — esta skill prepara
um pedido **completo e agrupado**, para o dev entender sem precisar voltar com perguntas.

## Passos

1. **Levante as operações de escrita** da funcionalidade atual (criar, editar,
   aprovar, cancelar, excluir...). Converse com a pessoa para entender o objetivo
   de negócio de cada uma.
2. **Consulte o Second Brain** (`mcp__second-brain__list_docs` / `read_doc`):
   - já existe endpoint para isso? Se sim, use-o — não peça de novo;
   - quais tabelas/colunas da MundPay são afetadas e quais regras se aplicam.
   Se o MCP não estiver conectado, pare e siga `.claude/rules/second-brain.md`.
3. **Leia `docs/solicitacao-de-endpoints.md`** e reaproveite o que já existe:
   - preencha o cabeçalho (aplicação, área, responsável, data — pergunte à pessoa);
   - remova a linha/seção de exemplo `EP-001` se ainda for o placeholder;
   - continue a numeração (`EP-00N`) e não duplique pedidos.
4. **Para cada endpoint faltante**, adicione na tabela de resumo (status
   `pendente`) e uma seção completa com: contexto de negócio, tela que usa,
   método/caminho sugerido, quem pode executar, idempotência, campos de entrada
   (tipo, obrigatório, regras), resposta de sucesso, erros previstos, tabelas
   afetadas (conforme Second Brain) e observações.
   - Valores monetários em centavos; datas em ISO 8601.
   - Prefira poucos endpoints coesos a muitos endpoints genéricos
     (nada de "UPDATE em qualquer tabela").
5. **No código**, crie/atualize a função correspondente em
   `src/lib/mundpay/endpoints.ts` com `return endpointPendente("EP-00N")` e trate
   `EndpointPendenteError` na tela com mensagem amigável ("aguardando liberação do
   time de tecnologia").
6. **Explique à pessoa**, em linguagem simples:
   - quais endpoints foram pedidos e por quê;
   - que ela deve enviar `docs/solicitacao-de-endpoints.md` ao time de tecnologia;
   - o que já funciona agora e o que fica aguardando.

## Quando o endpoint for entregue

Atualize o status para `entregue`, documente o caminho/contrato real na seção e
substitua `endpointPendente(...)` pela chamada `mundpayApi(...)` real.
