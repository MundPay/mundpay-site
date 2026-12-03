import assert from "node:assert/strict";
import { readdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import test from "node:test";
import { readJson, replyJson, startNext, startStub } from "./support/local-next.mjs";

const lead = {
  name: " Lead    Teste ",
  email: "LEAD@EXAMPLE.INVALID",
  whatsapp: "+12025550123",
  revenue: "up-to-10k",
  platform: "other",
  source: "lp",
  language: "pt-BR",
};

function post(origin, path, body, headers = {}, options = {}) {
  return fetch(origin + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: typeof body === "object" && !(body instanceof ReadableStream) ? JSON.stringify(body) : body,
    ...options,
  });
}

async function checkResponse(response, status, code) {
  const payload = await response.json();
  assert.equal(response.status, status, JSON.stringify(payload));
  if (code) assert.equal(payload.error?.code, code);
  return payload;
}

async function checkNextManager(file, expected) {
  assert.deepEqual(JSON.parse(await readFile(file, "utf8")), { nextManager: expected });
}

test("leads alternam em sequência e o health verifica o armazenamento", async (context) => {
  const { origin, statePath, directory, output } = await startNext(context);
  const submit = (body, headers) => post(origin, "/api/leads", body, headers);
  await assert.rejects(readFile(statePath), { code: "ENOENT" });

  const accepted = await submit(lead, { origin: "http://127.0.0.1:5627" });
  assert.match((await checkResponse(accepted, 201)).leadId, /^mock_[0-9a-f]{20}$/);
  assert.match(accepted.headers.get("x-request-id"), /^[0-9a-f-]{36}$/);
  await checkNextManager(statePath, "brenno");

  const concurrent = await Promise.all([submit(lead), submit(lead)]);
  assert.notEqual(
    (await checkResponse(concurrent[0], 201)).leadId,
    (await checkResponse(concurrent[1], 201)).leadId,
  );
  await checkNextManager(statePath, "brenno");
  assert.deepEqual(await readdir(dirname(statePath)), ["state.json"]);

  await writeFile(statePath, "arquivo corrompido");
  await checkResponse(await submit(lead), 201);
  await checkNextManager(statePath, "brenno");

  const health = await checkResponse(await fetch(origin + "/api/health"), 200);
  assert.deepEqual(health, { status: "ok", checks: { assignmentStorage: "ok" } });
  const storage = dirname(statePath);
  await rename(storage, join(directory, "previous-assignment"));
  await writeFile(storage, "arquivo no lugar do diretório de estado", { flag: "wx" });
  const unhealthy = await checkResponse(await fetch(origin + "/api/health"), 503);
  assert.equal(unhealthy.checks.assignmentStorage, "erro");
  assert.doesNotMatch(output(), /lead@example\.invalid|\+12025550123/i);
});

test("captação valida origem, tipo e tamanho do corpo e aplica limite", async (context) => {
  const { origin } = await startNext(context, { RATE_LIMIT_MAX_REQUESTS: "2" });
  const submit = (body, headers, options) => post(origin, "/api/leads", body, headers, options);
  const address = (last) => ({ "x-test-ip": `192.0.2.${last}` });

  await checkResponse(await submit(lead, { origin: "https://other.example.test" }), 403, "CORS_FORBIDDEN");
  await checkResponse(await submit("{}", { ...address(1), "Content-Type": "text/plain" }), 415, "UNSUPPORTED_MEDIA_TYPE");
  await checkResponse(await submit("{broken", address(1)), 400, "INVALID_JSON");
  await checkResponse(await submit({ ...lead, manager: "alex" }, address(2)), 422, "VALIDATION_ERROR");
  await checkResponse(await submit({ padding: "a".repeat(22_000) }, address(2)), 413, "PAYLOAD_TOO_LARGE");

  const oversized = new ReadableStream({
    start(controller) {
      const chunk = new TextEncoder().encode(" ".repeat(6_500));
      for (let part = 0; part < 4; part += 1) controller.enqueue(chunk);
      controller.close();
    },
  });
  await checkResponse(await submit(oversized, address(3), { duplex: "half" }), 413, "PAYLOAD_TOO_LARGE");
  await checkResponse(await submit(lead, address(3)), 201);
  const throttled = await submit(lead, address(3));
  await checkResponse(throttled, 429, "RATE_LIMITED");
  assert.ok(Number(throttled.headers.get("retry-after")) > 0);

  const contactResponse = await post(origin, "/api/bridge/contact", { ...contact, website: "honeypot" }, address(3));
  await checkResponse(contactResponse, 202);
});

test("Data Crazy usa o telefone exato e mantém o rodízio em falhas do CRM", async (context) => {
  const created = new Map();
  let providerMode = "ok";
  const calls = [];

  const crm = await startStub(context, async (request, response) => {
    assert.equal(request.headers.authorization, "Bearer fake-crm-token");
    const url = new URL(request.url, "http://127.0.0.1");
    if (request.method === "GET" && url.pathname === "/api/v1/leads") {
      const phone = url.searchParams.get("search");
      calls.push({ type: "lookup", phone });
      const similar = { id: "similar", rawPhone: "+12025550124" };
      const exact = created.get(phone);
      return replyJson(response, 200, { data: exact ? [similar, exact] : [similar] });
    }

    const payload = await readJson(request);
    if (request.method === "POST" && url.pathname === "/api/v1/leads") {
      calls.push({ type: "create", payload });
      const id = payload.source === "lp" ? "lead-local" : "diagnostic-local";
      created.set(payload.phone, { id, rawPhone: payload.phone });
      return response.writeHead(201).end();
    }
    if (request.method === "POST" && url.pathname === "/api/v1/businesses") {
      calls.push({ type: "deal", payload });
      if (providerMode === "timeout") {
        response.writeHead(201, { "Content-Type": "application/json" });
        return response.write('{"id":');
      }
      return replyJson(response, providerMode === "ok" ? 201 : providerMode, { id: "deal-local" });
    }
    response.writeHead(404).end();
  });
  const { origin, statePath, output } = await startNext(context, {
    DATACRAZY_MOCK: "false",
    DATACRAZY_API_URL: crm,
    DATACRAZY_API_TOKEN: "fake-crm-token",
    DATACRAZY_ALEX_ATTENDANT_ID: "alex-agent",
    DATACRAZY_ALEX_STAGE_ID: "alex-stage",
    DATACRAZY_BRENNO_ATTENDANT_ID: "brenno-agent",
    DATACRAZY_BRENNO_STAGE_ID: "brenno-stage",
    DATACRAZY_TIMEOUT_MS: "650",
  });

  const submit = async (status, code) => checkResponse(await post(origin, "/api/leads", lead), status, code);
  assert.equal((await submit(201)).leadId, "lead-local");
  assert.deepEqual(calls, [
    { type: "lookup", phone: lead.whatsapp },
    { type: "create", payload: {
      name: "Lead Teste", phone: lead.whatsapp, email: "lead@example.invalid",
      source: "lp", attendant: { id: "alex-agent" },
    } },
    { type: "lookup", phone: lead.whatsapp },
    { type: "deal", payload: { leadId: "lead-local", stageId: "alex-stage", attendantId: "alex-agent" } },
  ]);
  await checkNextManager(statePath, "brenno");

  for (const [mode, status, code] of [[500, 502, "CRM_FAILURE"], [429, 503, "CRM_UNAVAILABLE"], ["timeout", 502, "CRM_FAILURE"]]) {
    providerMode = mode;
    await submit(status, code);
    await checkNextManager(statePath, "brenno");
  }
  providerMode = "ok";
  await submit(201);
  assert.deepEqual(calls.at(-1).payload, { leadId: "lead-local", stageId: "brenno-stage", attendantId: "brenno-agent" });
  await checkNextManager(statePath, "alex");

  const diagnostic = { name: "Ana", whatsapp: "+5511999999999", email: "ana@example.invalid", source: "diagnostic" };
  calls.length = 0;
  await checkResponse(await post(origin, "/api/leads", { ...diagnostic, abroad: "sim" }), 422, "VALIDATION_ERROR");
  assert.deepEqual(calls, []);
  assert.equal((await checkResponse(await post(origin, "/api/leads", diagnostic), 201)).leadId, "diagnostic-local");
  assert.deepEqual(calls, [
    { type: "lookup", phone: diagnostic.whatsapp },
    { type: "create", payload: {
      name: diagnostic.name, phone: diagnostic.whatsapp, email: diagnostic.email,
      source: "diagnostic", attendant: { id: "alex-agent" },
    } },
    { type: "lookup", phone: diagnostic.whatsapp },
    { type: "deal", payload: { leadId: "diagnostic-local", stageId: "alex-stage", attendantId: "alex-agent" } },
  ]);
  await checkNextManager(statePath, "brenno");
  assert.doesNotMatch(output(), /fake-crm-token|lead@example\.invalid|\+12025550123/i);
});

const contact = {
  submissionId: "2f84b8c4-68f1-4ac2-9850-726f73e389aa",
  turnstileToken: "token-local",
  name: "Pessoa Teste",
  company: "Empresa Teste",
  email: "CONTATO@EXAMPLE.INVALID",
  country: "br",
  volume: "v1",
  message: "<script>alert(1)</script>",
  consent: true,
  language: "es",
  website: "",
};

test("Bridge verifica Turnstile e usa a chave de idempotência no Resend", async (context) => {
  const validated = [];
  const sent = [];
  let sendMode = "ok";
  const providers = await startStub(context, async (request, response) => {
    const payload = await readJson(request);
    if (request.url === "/siteverify") {
      assert.equal(payload.secret, "fake-turnstile-secret");
      validated.push(payload.response);
      if (payload.response === "verification-timeout") return;
      if (payload.response === "verification-http-error") return response.writeHead(503).end();
      if (payload.response === "invalid-secret") {
        return replyJson(response, 200, { success: false, "error-codes": ["invalid-input-secret"] });
      }
      return replyJson(response, 200, {
        success: payload.response !== "expired-token",
        hostname: payload.response === "wrong-host" ? "wrong.example.test" : "mundpay.example.test",
        action: payload.response === "wrong-action" ? "elsewhere" : "bridge_contact",
      });
    }
    if (request.url === "/emails") {
      assert.equal(request.headers.authorization, "Bearer re_fake_token");
      sent.push({ key: request.headers["idempotency-key"], payload });
      if (sendMode === "timeout") return;
      return sendMode === "ok"
        ? replyJson(response, 200, { id: "mail-local" })
        : replyJson(response, 500, { name: "internal_server_error", message: "Simulated failure" });
    }
    response.writeHead(404).end();
  });
  const { origin, output } = await startNext(context, {
    TEST_TURNSTILE_URL: providers + "/siteverify",
    TURNSTILE_SECRET_KEY: "fake-turnstile-secret",
    TURNSTILE_ALLOWED_HOSTNAMES: "mundpay.example.test",
    TURNSTILE_TIMEOUT_MS: "900",
    RESEND_API_KEY: "re_fake_token",
    RESEND_BASE_URL: providers,
    BRIDGE_CONTACT_FROM: "bridge@example.invalid",
    BRIDGE_CONTACT_TO: "team@example.invalid",
    RESEND_TIMEOUT_MS: "650",
    RATE_LIMIT_MAX_REQUESTS: "20",
  });

  const submit = async (changes, status, code) => {
    const response = await post(origin, "/api/bridge/contact", { ...contact, ...changes });
    return checkResponse(response, status, code);
  };
  assert.deepEqual(await submit({}, 202), { success: true });
  await submit({ turnstileToken: "retry-token" }, 202);
  await submit({ website: "honeypot" }, 202);
  assert.deepEqual(validated, ["token-local", "retry-token"]);
  assert.equal(sent.length, 2);
  assert.deepEqual(sent[0], sent[1]);
  assert.equal(sent[0].key, "bridge-contact/" + contact.submissionId);
  assert.equal(sent[0].payload.reply_to, "contato@example.invalid");
  assert.deepEqual(sent[0].payload.to, ["team@example.invalid"]);
  assert.match(sent[0].payload.html, /&lt;script&gt;/);
  assert.doesNotMatch(sent[0].payload.html, /<script>/);
  assert.doesNotMatch(JSON.stringify(sent), /token-local|retry-token/);

  for (const token of ["wrong-host", "wrong-action", "expired-token"]) {
    await submit({ turnstileToken: token }, 403, "TURNSTILE_REJECTED");
  }
  for (const token of ["invalid-secret", "verification-http-error", "verification-timeout"]) {
    await submit({ turnstileToken: token }, 503, "TURNSTILE_UNAVAILABLE");
  }
  await submit({ consent: false }, 422, "VALIDATION_ERROR");
  await submit({ to: "wrong@example.invalid" }, 422, "VALIDATION_ERROR");
  assert.equal(sent.length, 2);

  sendMode = "failure";
  await submit({}, 502, "CONTACT_SEND_FAILED");
  sendMode = "timeout";
  await submit({}, 504, "CONTACT_TIMEOUT");
  assert.doesNotMatch(output(), /contato@example\.invalid|fake-turnstile-secret|token-local|re_fake_token/i);
});

test("formulários indisponíveis com configuração incompleta mantêm o health funcional", async (context) => {
  const incompleteCrm = await startNext(context, { DATACRAZY_MOCK: "false" });
  await checkResponse(await post(incompleteCrm.origin, "/api/leads", lead), 503, "CRM_UNAVAILABLE");
  await checkResponse(await post(incompleteCrm.origin, "/api/bridge/contact", contact), 503, "CONTACT_UNAVAILABLE");
  await checkResponse(await fetch(incompleteCrm.origin + "/api/health"), 200);

  const missingTurnstile = await startNext(context, {
    RESEND_API_KEY: "re_fake_token",
    BRIDGE_CONTACT_FROM: "bridge@example.invalid",
    BRIDGE_CONTACT_TO: "team@example.invalid",
  });
  await checkResponse(await post(missingTurnstile.origin, "/api/bridge/contact", contact), 503, "TURNSTILE_UNAVAILABLE");
  await checkResponse(await post(missingTurnstile.origin, "/api/leads", lead), 201);
});
