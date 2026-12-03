const fetchLocal = globalThis.fetch;
const siteverify = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

globalThis.fetch = (input, options) => {
  const requested = new URL(input instanceof Request ? input.url : input);
  const target = requested.href === siteverify && process.env.TEST_TURNSTILE_URL;
  const url = target ? new URL(target) : requested;
  if (url.protocol !== "http:" || url.hostname !== "127.0.0.1") {
    throw new Error("Os testes HTTP só podem usar serviços locais.");
  }
  return fetchLocal(target ? url : input, { ...options, redirect: "error" });
};
