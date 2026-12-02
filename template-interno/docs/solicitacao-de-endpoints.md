# Solicitação de endpoints — API MundPay

> Documento para enviar ao time de tecnologia. Lista as operações de **escrita**
> (criar/alterar dados da MundPay) que esta aplicação precisa e que ainda não
> existem na API. Mantido pelo Claude com a skill `/solicitar-endpoints`.

| Campo | Valor |
|---|---|
| Aplicação | _(nome da aplicação)_ |
| Área solicitante | _(ex.: Financeiro)_ |
| Responsável pela aplicação | _(nome)_ |
| Data do pedido | _(AAAA-MM-DD)_ |

## Resumo

| ID | Endpoint | Para quê | Status |
|---|---|---|---|
| _EP-001_ | _`POST /v1/exemplo`_ | _exemplo — remover_ | _pendente_ |

Status possíveis: `pendente` → `em análise` → `entregue` (ou `recusado`, com motivo).

---

## EP-001 — _(nome da operação)_

- **Para que serve (contexto de negócio):** …
- **Funcionalidade / tela que usa:** …
- **Método e caminho sugeridos:** `POST /v1/...`
- **Quem pode executar:** …
- **Idempotência necessária:** sim/não

**Entrada (body):**

| Campo | Tipo | Obrigatório | Regras |
|---|---|---|---|
| … | … | … | … |

**Resposta esperada (sucesso):**

```json
{}
```

**Erros previstos:** …

**Tabelas da MundPay afetadas (conforme Second Brain):** …

**Regras de negócio / observações:** …
