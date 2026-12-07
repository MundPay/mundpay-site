import { localizeHref } from "@/lib/site/routes";
import type { SiteLocale } from "@/lib/site/locales";
import { catalogHomeSections, type CatalogHomeSections } from "@/lib/site/locales/pt-BR/catalogHomeSections";
import Image from "next/image";
import Link from "next/link";
import { appStoreHref, playStoreHref } from "@/components/site/footer/footerData";
import { AppPreview } from "./AppPreview";

const integrations = [
  [
    ["Shopify", "shopify.png"], ["Utmify", "utmify.png"], ["Facebook", "facebook.png"], ["ActiveCampaign", "active-campaign.png"],
    ["Memberkit", "memberkit.svg"], ["Cademí", "cademi.png"], ["WhatsApp", "whatsapp.svg"], ["Voxuy", "voxuy.png"], ["BotConversa", "bot-conversa.png"],
  ],
  [
    ["Astron Members", "astron-members.png"], ["Notazz", "notazz.png"], ["SMS Funnel", "sms-funnel.png"], ["RedTrack", "redtrack.png"],
    ["xTracky", "x-tracky.png"], ["Hotzapp", "hotzapp.png"], ["eNotas", "enotas.png"],
  ],
] as const;

function StoreLinks({ localized = catalogHomeSections.appIntegrations }: { localized?: CatalogHomeSections["appIntegrations"]; locale?: SiteLocale }) {
  return (
    <div className="stores">
      <a className="store" href={appStoreHref}>
        <svg viewBox="0 0 16 18" aria-hidden="true"><path d="M13.2 9.6c0-2 1.6-3 1.7-3a3.7 3.7 0 00-2.9-1.6c-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7A3.9 3.9 0 003 7c-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.5.6 1.7-1 2.3-2a7.6 7.6 0 001-2.1 3.3 3.3 0 01-1.5-3.3zM11.3 3.5A3.4 3.4 0 0012.1 1a3.4 3.4 0 00-2.3 1.2 3.2 3.2 0 00-.8 2.4 2.8 2.8 0 002.3-1.1z" /></svg>
        <span><small>{localized.appStorePrefix}</small>App Store</span>
      </a>
      <a className="store" href={playStoreHref}>
        <svg viewBox="0 0 16 18" aria-hidden="true"><path d="M1.4 1l8.2 8-8.2 8a1 1 0 01-.4-.8V1.8a1 1 0 01.4-.8zm9.1 8.9l2.2 2.2-10 5.6zm0-1.8L2.7.3l10 5.6zm3.1-1.3l2.2 1.2a1 1 0 010 1.9l-2.2 1.2-2.4-2.2z" /></svg>
        <span><small>{localized.playStorePrefix}</small>Google Play</span>
      </a>
    </div>
  );
}

function IntegrationLogos({ localized = catalogHomeSections.appIntegrations }: { localized?: CatalogHomeSections["appIntegrations"]; locale?: SiteLocale }) {
  return (
    <div className="logos" aria-label={localized.integrations}>
      {integrations.map((row, rowIndex) => (
        <div className={"logos__row" + (rowIndex ? " logos__row--rev" : "")} key={row[0][0]}>
          <div className="logos__track">
            {[...row, ...row].map(([name, asset], index) => {
              const logo = <Image src={"/assets/catalog/integrations/" + asset} width={30} height={30} alt="" unoptimized />;
              return (
                <span key={name + "-" + index} aria-hidden={index >= row.length || undefined}>
                  {name === "WhatsApp" ? <i className="lg-wa">{logo}</i> : logo}{name}
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export function AppIntegrations({ locale = "pt-BR", localized = catalogHomeSections.appIntegrations }: { localized?: CatalogHomeSections["appIntegrations"]; locale?: SiteLocale }) {
  return (
    <section className="stack" aria-labelledby="home-app-title">
      <div className="wrap stack__grid">
        <article className="app spot rv">
          <div className="app__txt">
            <p className="serif eyebrow">{localized.appEyebrow}</p>
            <h2 className="h3" id="home-app-title">{localized.appTitle}<br />{localized.appAccent}</h2>
            <p>{localized.appDescription}</p>
            <StoreLinks localized={localized} />
          </div>
          <AppPreview />
        </article>
        <article className="integ spot rv">
          <p className="serif eyebrow">{localized.integrationEyebrow}</p>
          <h2 className="h3">{localized.integrationTitle}<br />{localized.integrationAccent}</h2>
          <p>{localized.integrationDescription + " "}<Link href={localizeHref("/developers", locale)} prefetch={false}>{localized.api}</Link>{localized.rest}</p>
          <IntegrationLogos localized={localized} />
        </article>
      </div>
    </section>
  );
}
