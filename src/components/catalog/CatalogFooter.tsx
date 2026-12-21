import { catalogHomeSections, type CatalogHomeSections } from "@/lib/site/locales/pt-BR/catalogHomeSections";
import Image from "next/image";
import { FooterSocialLink } from "@/components/site/footer/FooterSocialLink";
import { appStoreHref, mundUsaOfficeAddress, playStoreHref, socialLinks } from "@/components/site/footer/footerData";
import { comparisonPlatforms, comparisonSlugs } from "@/lib/catalog/comparisons";
import { comparisonPath } from "@/lib/catalog/paths";
import { blogHref, contactHref, helpHref, ordersHref, supportEmailHref } from "@/lib/catalog/links";
import { footer } from "@/lib/site/locales/pt-BR/footer";
import { footer as englishFooter } from "@/lib/site/locales/en/footer";
import { catalogRegulatoryNotice } from "@/lib/site/locales/es/catalogHome";
import { localizeHref } from "@/lib/site/routes";
import type { SiteLocale } from "@/lib/site/locales";
import { CatalogClocks } from "./CatalogMotion";
import { FooterWordmark } from "./FooterWordmark";

const notices = { "pt-BR": footer.regulatoryNotice, en: englishFooter.regulatoryNotice, es: catalogRegulatoryNotice };

export function CatalogFooter({ slug, localized = catalogHomeSections.footer, locale = "pt-BR" }: {
  slug: string;
  localized?: CatalogHomeSections["footer"];
  locale?: SiteLocale;
}) {
  const regulatoryNotice = notices[locale].split(/(<strong>[^<]+<\/strong>)/);
  const columns = [
    [localized.product, [
      ["/checkout", localized.checkout], ["/link-de-pagamento", localized.paymentLink], ["/order-bump-e-upsell", localized.orderBump],
      ["/funil-de-vendas", localized.salesFunnel], ["/marketplace-publico", "Marketplace"], ["/direct-response", "Direct response"],
      ["/smart-multitry", "Smart Multitry"], ["/carteiras-digitais", localized.wallets], ["/seguranca", localized.security],
      ["/assinaturas", localized.subscriptions], ["/area-de-membros", localized.membersArea], ["/afiliados-e-coproducao", localized.affiliates],
      ["/relatorios", localized.reports], ["/ia", localized.ai], ["/developers", "API"], ["/checkout#segmentos", localized.whoItIsFor],
    ]],
    ["Global", [
      ["/cobertura", localized.countries], ["/metodos-de-pagamento", localized.paymentMethods], ["/taxas", localized.fees], ["/performance", localized.performance],
      ...comparisonSlugs.map((slug) => [comparisonPath(slug), "Mundpay × " + comparisonPlatforms[slug].name] as const),
    ]],
    [localized.company, [["/sobre", localized.about], ["/awards", "Mundpay Awards"], [blogHref, "Blog"], [ordersHref, localized.buyerArea],
      [appStoreHref, "App Store"], [playStoreHref, "Google Play"]]],
    [localized.helpAndLegal, [[helpHref, localized.helpCenter], [contactHref, "WhatsApp"], [supportEmailHref, "E-mail"],
      ["/termos-de-uso", localized.terms], ["/politica-de-privacidade", localized.privacy],
      ["/pagamentos-e-taxas", localized.paymentsAndFees], ["/refund-policy", localized.refunds], ["/canal-de-denuncias", localized.reporting]]],
  ] as const;
  const entities = [
    { name: "Mundpay", flag: "br", info: "CNPJ 55.009.285/0001-13", zone: "America/Sao_Paulo", city: "Rio de Janeiro" },
    { name: "Mundpay LLC", flag: "us", info: "EIN 36-5099929 · 169 Madison Avenue, New York, NY 10016", zone: "America/New_York", city: localized.newYork },
    { name: "Mund USA LLC", flag: "us", info: "EIN 32-0819366 · 1160 Heron Sound Dr Ste 50, Apopka, FL 32703", zone: "America/New_York", city: localized.florida },
    { name: "MundP Tech OÜ", flag: "ee", info: "17270502 · Harju maakond, Tallinn, Lasnamäe linnaosa, Ruunaoja tn 3, 11415", zone: "Europe/Tallinn", city: "Tallinn" },
    { name: "Mund USA LLC", flag: "us", info: `EIN 32-0819366 · ${mundUsaOfficeAddress}`, zone: "America/New_York", city: "Orlando" },
  ];
  return (
    <footer className="foot" id="rodape">
      <div className="wrap">
        <div className="foot__top">
          <div className="foot__brand">
            <Image src="/assets/catalog/brand/logo-color.svg" alt="Mundpay" width={150} height={27} />
            <p>{localized.tagline}</p>
            <div className="foot__social">
              {socialLinks.map((link) => <FooterSocialLink key={link.href} {...link} />)}
            </div>
          </div>
          <nav className="foot__cols" aria-label={localized.footerLabel}>
            {columns.map(([label, links]) => (
              <div key={label}>
                <p>{label}</p>
                {links.map(([href, name]) => <a href={localizeHref(href, locale)} aria-current={href === "/" + slug ? "page" : undefined} key={href}>{name}</a>)}
              </div>
            ))}
          </nav>
        </div>
        <FooterWordmark />
        <div className="foot__legal">
          <p className="fe__h">{localized.operationalFootprint}</p>
          <div className="fe__row">
            {entities.map(({ name, flag, info, zone, city }) => (
              <span className="fe" key={info}>
                <Image src={"/assets/catalog/flags/" + flag + ".svg"} alt="" width={20} height={14} />
                <span><b>{name}</b> · {info}</span>
                <CatalogClocks zone={zone} city={city} />
              </span>
            ))}
          </div>
          <p className="fe__seals"><span>PCI DSS</span><span>{localized.fraudProtection}</span><span>Smart Multitry</span><span>{localized.supportChannels}</span></p>
          <p className="fine catalog-regulatory-notice">
            {regulatoryNotice.map((part) => part.startsWith("<strong>") ? <strong key={part}>{part.slice(8, -9)}</strong> : part)}
          </p>
          <p className="foot__copy">
            <span>© {new Date().getUTCFullYear()} {localized.copyright}</span>
            <a href="#topo" className="totop">{localized.backToTop + " "}<svg viewBox="0 0 10 12" aria-hidden="true"><path d="M5 11V1M1 5l4-4 4 4" /></svg></a>
          </p>
        </div>
      </div>
    </footer>
  );
}
