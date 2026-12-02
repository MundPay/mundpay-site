import assert from "node:assert/strict";
import test from "node:test";
import { startNext } from "./support/local-next.mjs";

test("metadados públicos incluem Organization e o GTM só aparece com ID configurado", async (context) => {
  const { origin } = await startNext(context, { GTM_CONTAINER_ID: "GTM-LOCAL123" });
  const home = await fetch(origin + "/");
  assert.equal(home.status, 200);
  const html = await home.text();
  const schema = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
  assert.ok(schema, "Organization JSON-LD deve estar no HTML do servidor");
  assert.deepEqual(JSON.parse(schema), {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Mundpay",
    url: "https://mundpay.example.test/",
    logo: "https://mundpay.example.test/favicon.avif",
  });
  assert.match(html, /googletagmanager\.com\/ns\.html\?id=GTM-LOCAL123/);

  const expectedAlternates = [
    ["x-default", "https://mundpay.example.test/"],
    ["pt-BR", "https://mundpay.example.test/pt"],
    ["en", "https://mundpay.example.test/en"],
    ["es", "https://mundpay.example.test/es"],
  ];
  for (const [path, language, headline] of [
    ["/", "pt-BR", "Venda para quem paga"],
    ["/pt", "pt-BR", "Venda para quem paga"],
    ["/en", "en", "Sell to buyers who pay"],
    ["/es", "es", "Vende a quienes pagan"],
    ["/?lang=es", "es", "Vende a quienes pagan"],
    ["/en?lang=es", "en", "Sell to buyers who pay"],
  ]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const content = await response.text();
    assert.match(content, new RegExp('<html lang="' + language + '"'), path);
    assert.match(content, /data-page="home"/, path);
    assert.match(content, new RegExp('aria-label="' + headline), path);
    const alternates = [...content.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)];
    assert.deepEqual(alternates.map(([, language, href]) => [language, href]), expectedAlternates, path);
    assert.match(content, /id="cobertura"/, path);
  }

  for (const [path, headline] of [
    ["/ajuda", "Precisa de ajuda?"],
    ["/en/help", "Need Help?"],
    ["/en/me-ajuda", "Need Help?"],
    ["/pt/terms-of-service", "TERMOS GERAIS DE USO"],
    ["/en/terms-of-use", "GENERAL TERMS OF USE"],
  ]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const content = await response.text();
    assert.ok(content.includes(headline), path);
    const languagePrefix = path.startsWith("/en/") ? "/en" : "/pt";
    assert.ok(content.includes('href="' + languagePrefix + '#cobertura"'), path);
  }

  const campaign = await fetch(origin + "/en/lp");
  assert.equal(campaign.status, 200);
  const campaignHtml = await campaign.text();
  assert.match(campaignHtml, /The complete platform to scale/);
  assert.match(campaignHtml, /href="\/en#cobertura"/);

  const agreement = await fetch(origin + "/seller-agreement");
  assert.equal(agreement.status, 200);
  const contract = (await agreement.text()).match(/<article\b[^>]*lang="en"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert.ok(contract, "O contrato em inglês deve declarar o idioma do conteúdo");
  assert.deepEqual(contract.match(/<h1\b[^>]*>.*?<\/h1>/g), ["<h1>Seller Agreement</h1>"]);
  assert.match(contract, /<h2>4\) Registration, Onboarding, KYC\/KYB and Security<\/h2>/);
  assert.match(contract, /<h3>4\.7 PEP/);

  const bridge = await fetch(origin + "/es/bridge");
  assert.equal(bridge.status, 200);
  assert.match(bridge.headers.get("x-robots-tag"), /noindex/);

  const { origin: disabled } = await startNext(context);
  const withoutTags = await fetch(disabled + "/me-ajuda");
  assert.equal(withoutTags.status, 200);
  assert.doesNotMatch(await withoutTags.text(), /googletagmanager\.com/);
});
