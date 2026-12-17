import assert from "node:assert/strict";
import { get } from "node:http";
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
    ["/", "en", "Sell to buyers who pay"],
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
    ["/pt/ajuda", "Precisa de ajuda?"],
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

  const agreementPt = await fetch(origin + "/pt/seller-agreement");
  assert.equal(agreementPt.status, 200);
  const agreementPtHtml = await agreementPt.text();
  assert.match(agreementPtHtml, /<title>Contrato do Vendedor \| Mundpay<\/title>/);
  const contractPt = agreementPtHtml.match(/<article\b[^>]*lang="pt-BR"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert.ok(contractPt, "A tradução deve declarar o idioma do conteúdo");
  assert.deepEqual(contractPt.match(/<h1\b[^>]*>.*?<\/h1>/g), ["<h1>Contrato do Vendedor</h1>"]);
  assert.match(contractPt, /<h3>4\.7 PEP \(Pessoa Exposta Politicamente\) — Inelegibilidade absoluta<\/h3>/);
  assert.equal(contractPt.match(/<p\b/g)?.length, contract.match(/<p\b/g)?.length);
  for (const reference of [
    "7 de setembro de 2025",
    "55.009.285/0001-13",
    "32-0819366",
    "36-5099929",
    "17270502",
    "Merchant of Record (MoR)",
    "72 (setenta e duas) horas úteis",
    "nos últimos 5 anos",
    "help@mundpay.com",
    "order.mundpay.com",
  ]) assert.ok(contractPt.includes(reference), reference);

  const bridge = await fetch(origin + "/es/bridge");
  assert.equal(bridge.status, 200);
  assert.match(bridge.headers.get("x-robots-tag"), /noindex/);

  const { origin: disabled } = await startNext(context);
  const withoutTags = await fetch(disabled + "/me-ajuda");
  assert.equal(withoutTags.status, 200);
  assert.doesNotMatch(await withoutTags.text(), /googletagmanager\.com/);
});

async function readPageWithHost(origin, path, headers) {
  const response = await new Promise((resolve, reject) => {
    get(origin + path, { headers }, resolve).once("error", reject);
  });
  response.setEncoding("utf8");
  let html = "";
  for await (const chunk of response) html += chunk;
  return { status: response.statusCode, headers: response.headers, html };
}

test("idioma da página segue prefixo, query, cookie, domínio e padrão", async (context) => {
  const { origin } = await startNext(context);
  for (const [path, headers, language] of [
    ["/", {}, "en"],
    ["/", { host: "mundpay.com.br" }, "pt-BR"],
    ["/", { host: "mundpay.com" }, "en"],
    ["/", { host: "mundpay.com.br", cookie: "mundpay-language=en" }, "en"],
    ["/", { host: "mundpay.com", cookie: "mundpay-language=pt-BR" }, "pt-BR"],
    ["/?lang=en", { host: "mundpay.com.br", cookie: "mundpay-language=pt-BR" }, "en"],
    ["/pt?lang=en", { host: "mundpay.com", cookie: "mundpay-language=en" }, "pt-BR"],
  ]) {
    const response = await readPageWithHost(origin, path, headers);
    assert.equal(response.status, 200);
    assert.ok(response.html.includes('<html lang="' + language + '"'), JSON.stringify({ path, headers }));
  }

  for (const [path, rate, fixed] of [
    ["/pt", "9,90%", "+ US$ 0,50"],
    ["/en", "9.90%", "+ US$0.50"],
    ["/es", "9,90 %", "+ US$ 0,50"],
  ]) {
    const html = await (await fetch(origin + path)).text();
    assert.ok(html.includes('<div class="vz-tx"><b>' + rate + '</b><span>' + fixed + '</span>'), path);
  }
});

test("aliases legais e de ajuda resolvem canonicals por idioma e preservam parâmetros", async (context) => {
  const { origin } = await startNext(context);
  for (const [source, headers, target, status] of [
    ["/help?utm_source=qa", {}, "/en/help?utm_source=qa", 307],
    ["/terms-of-use", {}, "/en/terms-of-use", 307],
    ["/terms-of-use", { host: "mundpay.com.br" }, "/pt/termos-de-uso", 307],
    ["/terms-of-service", { cookie: "mundpay-language=pt-BR" }, "/pt/termos-de-uso", 307],
    ["/en/ajuda?ref=qa", {}, "/en/help?ref=qa", 308],
    ["/pt/privacy-policy", {}, "/pt/politica-de-privacidade", 308],
  ]) {
    const response = await readPageWithHost(origin, source, headers);
    assert.equal(response.status, status, source);
    const location = new URL(response.headers.location, origin);
    assert.equal(location.pathname + location.search, target, source);
  }

  for (const [path, locale, canonical, headers] of [
    ["/pt/me-ajuda", "pt-BR", "/pt/me-ajuda", {}],
    ["/en/help", "en", "/en/help", {}],
    ["/me-ajuda", "en", "/en/help", {}],
    ["/me-ajuda", "pt-BR", "/pt/me-ajuda", { host: "mundpay.com.br" }],
    ["/pt/termos-de-uso", "pt-BR", "/pt/termos-de-uso", {}],
    ["/en/terms-of-use", "en", "/en/terms-of-use", {}],
    ["/pt/seller-agreement", "pt-BR", "/pt/seller-agreement", {}],
    ["/en/seller-agreement", "en", "/en/seller-agreement", {}],
  ]) {
    const { status, html } = await readPageWithHost(origin, path, headers);
    assert.equal(status, 200, path);
    assert.ok(html.includes('<html lang="' + locale + '"'), path);
    assert.ok(html.includes('<link rel="canonical" href="https://mundpay.example.test' + canonical + '"'), path);
  }

  const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
  const paths = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname));
  for (const path of ["/pt/me-ajuda", "/en/help", "/pt/termos-de-uso", "/en/terms-of-use", "/pt/seller-agreement", "/en/seller-agreement", "/pt/taxas", "/en/taxas", "/es/taxas"]) {
    assert.ok(paths.has(path), path);
  }
});

test("o diagnóstico aceita PT e redireciona EN enquanto a tradução está pendente", async (context) => {
  const { origin } = await startNext(context);
  const portuguese = await fetch(origin + "/pt/diagnostico", { redirect: "manual" });
  assert.equal(portuguese.status, 200);
  assert.match(await portuguese.text(), /<html lang="pt-BR"/);

  const english = await fetch(origin + "/en/diagnostico?utm_source=qa", { redirect: "manual" });
  assert.equal(english.status, 307);
  const location = new URL(english.headers.get("location"), origin);
  assert.equal(location.pathname + location.search, "/pt/diagnostico?utm_source=qa");
  await english.text();
});

test("a home dá acesso aos pedidos e ao cadastro direto e mantém o texto de Awards nos três idiomas", async (context) => {
  const { origin } = await startNext(context);
  for (const [prefix, buyerArea, awardText] of [
    ["pt", "Comprei pela Mundpay", "dinheiro emoldurado"],
    ["en", "I bought through Mundpay", "money framed inside"],
    ["es", "Compré a través de Mundpay", "dinero enmarcado"],
  ]) {
    const [home, awards] = await Promise.all(["", "/awards"].map(async (suffix) => {
      const response = await fetch(origin + "/" + prefix + suffix);
      assert.equal(response.status, 200);
      return response.text();
    }));
    const buyerLink = home.match(/<a\b[^>]*class="pill-search"[^>]*>/)?.[0];
    assert.ok(buyerLink?.includes('href="https://orders.mundpay.com/"'), prefix);
    assert.ok(buyerLink.includes('aria-label="' + buyerArea + '"'), prefix);
    assert.doesNotMatch(home, /href="#criar"/, prefix);
    const signup = 'href="https://login.mundpay.com/register"';
    assert.ok(home.match(/class="hero__cta[^"]*"[^>]*>\s*<a\b[^>]*>/)?.[0].includes(signup), prefix);
    assert.ok(home.match(/<a\b[^>]*class="[^"]*\bcxc--cta\b[^"]*"[^>]*>/)?.[0].includes(signup), prefix);
    for (const html of [home, awards]) {
      assert.ok(html.includes(awardText), prefix);
      assert.doesNotMatch(html, /dinheiro de verdade emoldurado|real money framed|dinero real enmarcado/i, prefix);
    }
    assert.ok(awards.match(/<meta name="description"[^>]*>/)?.[0].includes(awardText), prefix);
  }
});

async function assertLocalizedCatalogRoutes(origin, paths) {
  const languages = [["pt", "pt-BR"], ["en", "en"], ["es", "es"]];
  const domain = "https://mundpay.example.test";
  for (const routePath of paths) {
    const titles = await Promise.all(languages.map(async ([prefix, lang]) => {
      const path = "/" + prefix + routePath;
      const response = await fetch(origin + path, { redirect: "manual" });
      assert.equal(response.status, 200, path);
      const html = await response.text();
      assert.ok(html.includes('<html lang="' + lang + '"'), path);
      assert.ok(html.includes('<link rel="canonical" href="' + domain + path + '"'), path);
      const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)];
      for (const [alternatePrefix, alternateLanguage] of languages) {
        assert.ok(alternates.some(([, language, href]) => language === alternateLanguage
          && href === domain + "/" + alternatePrefix + routePath), path);
      }
      assert.ok(html.includes('"inLanguage":"' + lang + '"'), path);
      return html.match(/<title>(.*?)<\/title>/)?.[1];
    }));
    assert.ok(titles.every(Boolean), routePath);
    assert.equal(new Set(titles).size, languages.length, routePath);
  }
}

test("as 21 páginas principais do catálogo renderizam PT, EN e ES com canonical e hreflang próprios", async (context) => {
  const { origin } = await startNext(context);
  const slugs = [
    "checkout", "link-de-pagamento", "order-bump-e-upsell", "funil-de-vendas", "marketplace-publico", "direct-response",
    "smart-multitry", "carteiras-digitais", "seguranca", "assinaturas", "afiliados-e-coproducao", "area-de-membros",
    "relatorios", "ia", "performance", "taxas", "cobertura", "developers", "sobre", "awards", "metodos-de-pagamento",
  ];
  await assertLocalizedCatalogRoutes(origin, slugs.map((slug) => "/" + slug));

  const { html: spanish } = await readPageWithHost(origin, "/es/taxas?utm_source=qa", { host: "mundpay.com.br" });
  assert.match(spanish, /Tarifas claras/);
  assert.match(spanish, /9,90 % \+ US\$ 0,50/);
  assert.match(spanish, /href="\/en\/taxas\?utm_source=qa"/);
  assert.match(spanish, /href="\/es\/checkout"/);

  const { html: automatic } = await readPageWithHost(origin, "/taxas", { host: "mundpay.com.br" });
  assert.match(automatic, /<html lang="pt-BR"/);
  const { html: preference } = await readPageWithHost(origin, "/taxas", { host: "mundpay.com.br", cookie: "mundpay-language=es" });
  assert.match(preference, /<html lang="es"/);
});

test("as 53 páginas de países renderizam PT, EN e ES e mantêm o checkout do comprador", async (context) => {
  const { origin } = await startNext(context);
  const slugs = [
    "brasil", "mexico", "argentina", "colombia", "chile", "peru",
    "uruguai", "equador", "estados-unidos", "canada", "portugal", "espanha",
    "paises-baixos", "belgica", "alemanha", "franca", "italia", "austria",
    "polonia", "reino-unido", "suecia", "noruega", "dinamarca", "finlandia",
    "suica", "paises-balticos", "zona-sepa", "china", "hong-kong", "india",
    "japao", "coreia-do-sul", "singapura", "malasia", "indonesia", "filipinas",
    "tailandia", "vietna", "taiwan", "australia", "nova-zelandia", "emirados-arabes-unidos",
    "arabia-saudita", "africa-do-sul", "nigeria", "quenia", "egito", "gana",
    "camaroes", "costa-do-marfim", "senegal", "uganda", "ruanda",
  ];
  const marketPaths = slugs.map((slug) => "/cobertura/" + slug);
  await assertLocalizedCatalogRoutes(origin, marketPaths);

  const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
  const urls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname));
  const countryUrls = [...urls].filter((path) => /^\/(pt|en|es)\/cobertura\//.test(path));
  assert.equal(countryUrls.length, 159);
  for (const marketPath of marketPaths) {
    for (const prefix of ["/pt", "/en", "/es"]) assert.ok(urls.has(prefix + marketPath), prefix + marketPath);
  }

  const { html: portugal } = await readPageWithHost(origin, "/en/cobertura/portugal?utm_source=qa", { host: "mundpay.com.br" });
  assert.match(portugal, /In Portugal, MB WAY/);
  assert.match(portugal, /What the buyer sees/);
  assert.match(portugal, /class="cm" lang="pt-PT" dir="ltr"/);
  assert.match(portugal, /href="\/es\/cobertura\/portugal\?utm_source=qa"/);
  assert.match(portugal, /href="\/en\/taxas"/);
  assert.match(portugal, /href="\/en\/cobertura\/espanha"/);

  const { html: mexico } = await readPageWithHost(origin, "/es/cobertura/mexico", { host: "mundpay.com" });
  assert.match(mexico, /En México, muchos compradores pagan en efectivo en OXXO/);
  assert.match(mexico, /Lo que ve el comprador/);
  assert.match(mexico, /class="cm" lang="es" dir="ltr"/);
  assert.match(mexico, /href="\/es\/metodos-de-pagamento\/oxxo"/);

  const { html: defaultsToPortuguese } = await readPageWithHost(origin, "/cobertura/portugal", { host: "mundpay.com.br" });
  assert.match(defaultsToPortuguese, /<html lang="pt-BR"/);
  const { html: savedSpanish } = await readPageWithHost(origin, "/cobertura/portugal", { host: "mundpay.com.br", cookie: "mundpay-language=es" });
  assert.match(savedSpanish, /<html lang="es"/);
  const { status: unknown } = await readPageWithHost(origin, "/es/cobertura/mercado-inexistente", {});
  assert.equal(unknown, 404);
});

test("os 108 métodos de pagamento renderizam PT, EN e ES com links e checkout localizados", async (context) => {
  const { origin } = await startNext(context);
  const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
  const urls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname));
  const localizedPaths = [...urls].filter((path) => /^\/(pt|en|es)\/metodos-de-pagamento\//.test(path));
  assert.equal(localizedPaths.length, 324);
  const methodPaths = localizedPaths.filter((path) => path.startsWith("/en/")).map((path) => path.slice(3));
  assert.equal(methodPaths.length, 108);
  for (const path of methodPaths) {
    for (const prefix of ["/pt", "/en", "/es"]) assert.ok(urls.has(prefix + path), prefix + path);
  }
  await assertLocalizedCatalogRoutes(origin, methodPaths);

  const { html: pix } = await readPageWithHost(origin, "/en/metodos-de-pagamento/pix?utm_source=qa", { host: "mundpay.com.br" });
  assert.match(pix, /central bank instant payment system/);
  assert.match(pix, /Confirmation in seconds/);
  assert.match(pix, /class="cm" lang="pt-BR" dir="ltr"/);
  assert.match(pix, /href="\/en\/cobertura\/brasil"/);
  assert.match(pix, /href="\/es\/metodos-de-pagamento\/pix\?utm_source=qa"/);

  const { html: oxxo } = await readPageWithHost(origin, "/es/metodos-de-pagamento/oxxo", { host: "mundpay.com" });
  assert.match(oxxo, /Pago en efectivo en tiendas de conveniencia OXXO/);
  assert.match(oxxo, /Un plazo de pago claro/);
  assert.match(oxxo, /href="\/es\/cobertura\/mexico"/);
  assert.match(oxxo, /id="method-boleto"/);
  assert.match(oxxo, /href="\/es\/metodos-de-pagamento\/boleto"/);

  const { html: card } = await readPageWithHost(origin, "/es/metodos-de-pagamento/visa", {});
  assert.match(card, /Tarjetas de crédito y débito Visa/);
  assert.match(card, /Disponible en/);
  assert.match(card, /class="cm" lang="en" dir="ltr"/);
  assert.match(card, /href="\/es\/cobertura"/);

  const { html: arabicCheckout } = await readPageWithHost(origin, "/en/metodos-de-pagamento/tabby", {});
  assert.match(arabicCheckout, /class="cm" lang="ar" dir="rtl"/);
  const { html: portuguese } = await readPageWithHost(origin, "/metodos-de-pagamento/pix", { host: "mundpay.com.br" });
  assert.match(portuguese, /<html lang="pt-BR"/);
  const { html: savedSpanish } = await readPageWithHost(origin, "/metodos-de-pagamento/pix", { host: "mundpay.com.br", cookie: "mundpay-language=es" });
  assert.match(savedSpanish, /<html lang="es"/);
  const { status } = await readPageWithHost(origin, "/es/metodos-de-pagamento/metodo-inexistente", {});
  assert.equal(status, 404);
});

test("os três comparativos renderizam PT, EN e ES e mantêm os valores da simulação", async (context) => {
  const { origin } = await startNext(context);
  const paths = ["/vs/hotmart", "/vs/kiwify", "/vs/hubla"];
  await assertLocalizedCatalogRoutes(origin, paths);

  const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
  const urls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname));
  for (const path of paths) {
    for (const prefix of ["/pt", "/en", "/es"]) assert.ok(urls.has(prefix + path), prefix + path);
  }

  for (const [path, hundredSaleDelta] of [
    ["/en/vs/hotmart", "2,003.27"],
    ["/en/vs/kiwify", "1,096.00"],
    ["/en/vs/hubla", "1,006.27"],
  ]) {
    const { html } = await readPageWithHost(origin, path, {});
    const saleSummary = html.match(/<div class="vsx__hero[^"]*">([\s\S]*?)<\/div>/)?.[1];
    assert.ok(saleSummary?.replaceAll("<!-- -->", "").includes("+ R$ " + hundredSaleDelta), path);
    assert.match(html, /On 100 identical sales/);
    assert.match(html, /Which platform do you sell on today/);
    assert.match(html, /href="\/en\/performance"/);
  }

  const { html: spanish } = await readPageWithHost(origin, "/es/vs/hotmart?utm_source=qa", { host: "mundpay.com.br" });
  assert.match(spanish, /Recibe más por venta/);
  assert.match(spanish, /9,9 % \+ R\$ 2,49/);
  assert.match(spanish, /¿En qué plataforma vendes hoy/);
  assert.match(spanish, /href="\/en\/vs\/hotmart\?utm_source=qa"/);

  const { html: portuguese } = await readPageWithHost(origin, "/vs/kiwify", { host: "mundpay.com.br" });
  assert.match(portuguese, /<html lang="pt-BR"/);
  assert.match(portuguese, /R\$ 1\.096,00/);
  const { html: home } = await readPageWithHost(origin, "/es", {});
  assert.match(home, /href="\/es\/vs\/hotmart"/);
  const { status: unknown } = await readPageWithHost(origin, "/en/vs/plataforma-inexistente", {});
  assert.equal(unknown, 404);
});
