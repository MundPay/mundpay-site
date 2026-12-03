import { spawn } from "node:child_process";
import { once } from "node:events";
import { access, mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const hostname = "127.0.0.1";
const serverModule = fileURLToPath(new URL("../../.next/standalone/server.js", import.meta.url));
const fetchGuard = fileURLToPath(new URL("./local-fetch.cjs", import.meta.url));

export async function startStub(context, handleRequest) {
  const server = createServer(handleRequest);
  const ready = once(server, "listening");
  server.listen(0, hostname);
  await ready;
  context.after(async () => {
    const closed = once(server, "close");
    server.close();
    server.closeAllConnections();
    await closed;
  });
  return `http://${hostname}:${server.address().port}`;
}

export async function readJson(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export function replyJson(response, status, payload) {
  response.writeHead(status, { "Content-Type": "application/json" });
  response.end(JSON.stringify(payload));
}

export async function startNext(context, overrides = {}) {
  await access(serverModule);
  const directory = await mkdtemp(join(tmpdir(), "mundpay-tests-"));
  context.after(() => rm(directory, { recursive: true, force: true }));
  const statePath = join(directory, "assignment", "state.json");

  const probe = createServer();
  const ready = once(probe, "listening");
  probe.listen(0, hostname);
  await ready;
  const port = probe.address().port;
  await new Promise((resolve, reject) => probe.close((error) => error ? reject(error) : resolve()));

  const child = spawn(process.execPath, ["--require", fetchGuard, serverModule], {
    env: {
      PATH: process.env.PATH,
      NEXT_TELEMETRY_DISABLED: "1",
      HOSTNAME: hostname,
      PORT: String(port),
      SITE_URL: "https://mundpay.example.test",
      GTM_CONTAINER_ID: "",
      CRISP_WEBSITE_ID: "",
      DATACRAZY_MOCK: "true",
      DATACRAZY_API_URL: "",
      DATACRAZY_API_TOKEN: "",
      DATACRAZY_ALEX_ATTENDANT_ID: "",
      DATACRAZY_ALEX_STAGE_ID: "",
      DATACRAZY_BRENNO_ATTENDANT_ID: "",
      DATACRAZY_BRENNO_STAGE_ID: "",
      DATACRAZY_TIMEOUT_MS: "10000",
      TURNSTILE_SITE_KEY: "",
      TURNSTILE_SECRET_KEY: "",
      TURNSTILE_ALLOWED_HOSTNAMES: "",
      TURNSTILE_TIMEOUT_MS: "5000",
      RESEND_API_KEY: "",
      RESEND_BASE_URL: "",
      BRIDGE_CONTACT_FROM: "",
      BRIDGE_CONTACT_TO: "",
      RESEND_TIMEOUT_MS: "10000",
      ASSIGNMENT_STATE_PATH: statePath,
      CORS_ALLOWED_ORIGINS: "http://127.0.0.1:5627",
      FORMS_TRUSTED_IP_HEADER: "x-test-ip",
      RATE_LIMIT_WINDOW_MS: "60000",
      RATE_LIMIT_MAX_REQUESTS: "10",
      REQUEST_BODY_LIMIT: "20kb",
      LOG_LEVEL: "info",
      TEST_TURNSTILE_URL: "",
      ...overrides,
    },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let output = "";
  for (const stream of [child.stdout, child.stderr]) {
    stream.setEncoding("utf8");
    stream.on("data", (chunk) => { output += chunk; });
  }

  let launchError;
  child.on("error", (error) => { launchError = error; });
  context.after(async () => {
    if (launchError || child.exitCode !== null || child.signalCode !== null) return;
    const stopped = once(child, "exit");
    child.kill("SIGTERM");
    await stopped;
  });

  const origin = `http://${hostname}:${port}`;
  const healthUrl = origin + "/api/health";
  for (let attempt = 0; attempt < 100; attempt += 1) {
    if (launchError || child.exitCode !== null) break;
    try {
      const response = await fetch(healthUrl, { signal: AbortSignal.timeout(1_000) });
      if (response.ok) {
        await response.arrayBuffer();
        return { origin, statePath, directory, output: () => output };
      }
    } catch {
      // O socket pode ainda estar iniciando.
    }
    await delay(100);
  }
  throw new Error("O Next não iniciou no ambiente de teste.", { cause: launchError });
}
