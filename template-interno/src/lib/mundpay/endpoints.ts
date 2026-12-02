import "server-only";
// import { mundpayApi } from "./api";

/**
 * Funções de negócio que ALTERAM dados da MundPay (via API).
 *
 * Quando o endpoint ainda não existe, a função usa `endpointPendente("EP-XXX")`
 * e o pedido fica registrado em docs/solicitacao-de-endpoints.md.
 * Quando o time de tecnologia entregar, troque pelo `mundpayApi(...)` real.
 *
 * Exemplo:
 *
 *   export async function aprovarSaque(input: { saqueId: string }) {
 *     return endpointPendente("EP-001");
 *     // depois de entregue:
 *     // return mundpayApi<{ status: string }>(`/v1/saques/${input.saqueId}/aprovar`, {
 *     //   method: "POST",
 *     //   idempotencyKey: crypto.randomUUID(),
 *     // });
 *   }
 */

export class EndpointPendenteError extends Error {
  constructor(public endpointId: string) {
    super(
      `Esta ação aguarda a liberação do endpoint ${endpointId} pelo time de tecnologia (ver docs/solicitacao-de-endpoints.md).`,
    );
    this.name = "EndpointPendenteError";
  }
}

export function endpointPendente(endpointId: string): never {
  throw new EndpointPendenteError(endpointId);
}
