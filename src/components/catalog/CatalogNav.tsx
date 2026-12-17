"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import Link from "next/link";
import Image from "next/image";
import { Fragment, useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { blogHref, contactHref, helpHref, loginHref, ordersHref } from "@/lib/catalog/links";
import { markets, paymentMethods, regions } from "@/lib/catalog/markets";
import { localizedPaymentMethodName } from "@/lib/catalog/page-ui";
import { marketPath, paymentMethodPath } from "@/lib/catalog/paths";
import { catalogBySlug, catalogGroupLabels } from "@/lib/catalog/pages";
import type { CatalogGroup } from "@/lib/catalog/types";
import { rememberLanguage } from "@/lib/site/browser-language";
import type { SiteLocale } from "@/lib/site/locales";
import { localizeHref } from "@/lib/site/routes";
import { marketDisplayName } from "@/lib/catalog/home-details";
import type { LanguageLink } from "@/components/site/header/LanguageSwitcher";
import { CatalogSignup } from "./CatalogSignup";

const productColumns: [CatalogGroup, string[]][][] = [
  [["sell", ["checkout", "link-de-pagamento", "order-bump-e-upsell", "funil-de-vendas", "marketplace-publico"]]],
  [["receive", ["direct-response", "smart-multitry", "carteiras-digitais", "seguranca", "cobertura", "taxas", "performance"]]],
  [["deliver", ["assinaturas", "area-de-membros"]], ["grow", ["afiliados-e-coproducao", "relatorios"]]],
  [["integrate", ["ia", "developers"]]],
];

const popularMethods = [
  ["Pix", "pix"], ["OXXO", "oxxo"], ["SPEI", "spei"], ["PSE", "pse"], ["MB WAY", "mb-way"],
  ["iDEAL", "ideal"], ["BLIK", "blik"], ["UPI", "upi"], ["Alipay", "alipay"], ["Venmo", "venmo"],
];
const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();


type Panel = "produto" | "global" | "empresa";

function Chevron() {
  return <svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" /></svg>;
}

function SearchIcon() {
  return <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" /><path d="M11 11l3.5 3.5" /></svg>;
}

function Flag({ code }: { code: string }) {
  return <Image src={"/assets/catalog/flags/" + code + ".svg"} width={20} height={14} alt="" />;
}

const languageOptions = {
  "pt-BR": { flag: "br", label: "Português", short: "PT" },
  en: { flag: "us", label: "English", short: "EN" },
  es: { flag: "es", label: "Español", short: "ES" },
};

function LanguageLinks({ links, locale, close }: { links: LanguageLink[]; locale: SiteLocale; close: () => void }) {
  return (
    <>
      {links.map(({ locale: language, href }) => {
        const { flag, label } = languageOptions[language];
        return (
          <li key={language}>
            <a className={language === locale ? "on" : undefined} href={href}
              hrefLang={language} lang={language} aria-current={language === locale ? "true" : undefined}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.currentTarget.hash = window.location.hash;
                rememberLanguage(language);
                close();
              }}><Flag code={flag} />{label}</a>
          </li>
        );
      })}
    </>
  );
}

export function CatalogNav({ slug, locale, languageLinks }: { slug: string; locale: SiteLocale; languageLinks: LanguageLink[] }) {
  const { sections, details } = useCatalogHomeCopy();
  const localized = sections.nav;
  const languageOption = languageOptions[locale];
  const companyLinks = [
    ["/sobre", localized.about, localized.companyLocations],
    ["/taxas", localized.fees, localized.payWhenYouSell],
    ["/awards", "Mundpay Awards", localized.awardRange],
    [blogHref, "Blog", localized.blogDescription],
    [helpHref, localized.helpCenter, localized.helpArticles],
    [contactHref, localized.contact, localized.contactChannels],
  ];
  const panelTitles = { produto: localized.product, global: "Global", empresa: localized.company };
  const [announcement, setAnnouncement] = useState(true);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [sheet, setSheet] = useState(false);
  const [languages, setLanguages] = useState(false);
  const [search, setSearch] = useState("");
  const [ink, setInk] = useState({ width: 0, left: 0 });
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLElement>(null);
  const menu = useRef<HTMLElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedAt = useRef(0);
  const query = normalize(search.trim());
  const matchingMarkets = markets.filter((market) =>
    !query || normalize([marketDisplayName(market, details), market.name, market.currency, ...market.codes, ...market.methods].join(" ")).includes(query));
  const matchingMethods = query
    ? paymentMethods
      .filter((method) => normalize(method.name + " " + localizedPaymentMethodName(method, locale)).includes(query))
      .map((method) => [localizedPaymentMethodName(method, locale), method.slug])
    : popularMethods;
  const current = "/" + slug;
  const link = (href: string) => localizeHref(href, locale);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const closePanels = useCallback(() => {
    cancelClose();
    setPanel(null);
    setInk({ width: 0, left: 0 });
  }, [cancelClose]);

  const focusPanel = useCallback((key: Panel) => {
    cancelClose();
    openedAt.current = window.scrollY;
    setPanel(key);
    setLanguages(false);
  }, [cancelClose]);

  function moveInk(element: HTMLElement) {
    const bounds = element.getBoundingClientRect();
    setInk({ width: bounds.width, left: bounds.left - (menu.current?.getBoundingClientRect().left ?? 0) });
  }

  useEffect(() => {
    function updateScroll() {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
      header.current?.classList.toggle("is-stuck", y > 30);
      if (Math.abs(y - openedAt.current) > 60) {
        setPanel(null);
        setInk((previous) => previous.width ? { width: 0, left: 0 } : previous);
      }
    }
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closePanels();
        setSheet(false);
        setLanguages(false);
      }
      if (event.key === "/" && window.innerWidth >= 1080 && !(event.target instanceof HTMLElement && event.target.closest("input,textarea,[contenteditable]"))) {
        event.preventDefault();
        focusPanel("global");
        requestAnimationFrame(() => searchInput.current?.focus());
      }
    }
    function closeLanguages(event: MouseEvent) {
      if (event.target instanceof Element && !event.target.closest(".lang")) setLanguages(false);
    }
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    document.addEventListener("keydown", keydown);
    document.addEventListener("click", closeLanguages);
    return () => {
      cancelClose();
      window.removeEventListener("scroll", updateScroll);
      document.removeEventListener("keydown", keydown);
      document.removeEventListener("click", closeLanguages);
    };
  }, [cancelClose, closePanels, focusPanel]);

  function menuButton(key: Panel) {
    return (
      <button
        type="button"
        className="nav__item"
        aria-expanded={panel === key}
        aria-controls={"catalog-menu-" + key}
        onMouseEnter={(event) => { moveInk(event.currentTarget); focusPanel(key); }}
        onClick={(event) => { if (panel === key && event.detail === 0) closePanels(); else focusPanel(key); }}
      >
        {panelTitles[key]} <Chevron />
      </button>
    );
  }

  const currentPage = (href: string) => href === current ? "page" : undefined;

  return (
    <>
      <a className="skip" href="#conteudo">{localized.skipToContent}</a>
      <div className="progress" aria-hidden="true"><i ref={progress} /></div>
      {announcement && (
        <div className="announce">
          <div className="announce__track">
            <span className="serif">{localized.largeVolume}</span>
            <a href={contactHref}>{localized.talkDirectly + " "}<span aria-hidden="true">→</span></a>
          </div>
          <button className="announce__x" type="button" aria-label={localized.closeNotice} onClick={() => setAnnouncement(false)}>×</button>
        </div>
      )}
      <header className={"nav" + (panel || sheet ? " is-open" : "")} ref={header}
        onMouseEnter={cancelClose} onMouseLeave={() => { closeTimer.current = setTimeout(closePanels, 160); }}>
        <div className="nav__bar">
          <Link prefetch={false} className="nav__logo" href={link("/")} aria-label={localized.homeLabel}><Image src="/assets/catalog/brand/logo-cream.svg" alt="Mundpay" width={130} height={23} /></Link>
          <nav className="nav__menu" aria-label={localized.mainNavigation} ref={menu}>
            <span className="nav__ink" style={{ width: ink.width, opacity: ink.width ? 1 : 0, transform: "translate(" + ink.left + "px,-50%)" }} aria-hidden="true" />
            {menuButton("produto")}
            {menuButton("global")}
            {[["/taxas", localized.fees], ["/awards", "Awards"], [slug ? "/awards#sellers" : "#sellers", "Sellers"]].map(([href, text]) => (
              <a className="nav__item" href={link(href)} aria-current={currentPage(href)} key={text}
                onMouseEnter={(event) => { setPanel(null); moveInk(event.currentTarget); }}>{text}</a>
            ))}
            {menuButton("empresa")}
          </nav>
          <div className="nav__right">
            {languageLinks.length > 0 && <div className={"lang" + (languages ? " open" : "")}>
              <button className="lang__btn" type="button" aria-expanded={languages} aria-label={localized.language} onClick={() => { closePanels(); setLanguages(!languages); }}>
                <Flag code={languageOption.flag} /><span>{languageOption.short}</span><Chevron />
              </button>
              <ul className="lang__list" hidden={!languages}><LanguageLinks links={languageLinks} locale={locale} close={() => setLanguages(false)} /></ul>
            </div>}
            <a className="pill-search" href={ordersHref} aria-label={localized.buyerArea} title={localized.buyerArea}>
              <SearchIcon /><span>{localized.buyerArea}</span>
            </a>
            <a className="nav__link" href={loginHref}>{localized.logIn}</a>
            <CatalogSignup className="btn btn--lima btn--sm btn--glint">
              <span>{localized.signUp}</span><svg className="arr" viewBox="0 0 14 10" aria-hidden="true"><path d="M1 5h12M9 1l4 4-4 4" /></svg>
            </CatalogSignup>
            <button className="burger" type="button" aria-label={sheet ? localized.closeMenu : localized.openMenu} aria-expanded={sheet} aria-controls="catalog-sheet"
              onClick={() => { closePanels(); setSheet(!sheet); }}><i /><i /></button>
          </div>
        </div>
        <div className={"mega" + (panel === "produto" ? " show" : "")} id="catalog-menu-produto" hidden={panel !== "produto"}>
          <div className="mega__grid mega__grid--produto">
            {productColumns.map((column) => (
              <div className="mega__col" key={column[0][0]}>
                {column.map(([group, slugs]) => (
                  <Fragment key={group}>
                    <p className="mega__h">{details?.groups[group] ?? catalogGroupLabels[group]}</p>
                    {slugs.map((key, index) => {
                      const entry = catalogBySlug.get(key);
                      return entry && (
                        <Link prefetch={false} key={key} href={link("/" + key)} aria-current={currentPage("/" + key)} style={{ "--k": index } as CSSProperties}>
                          <b>{details?.entries[key]?.[0] ?? entry.name}</b><span>{details?.entries[key]?.[1] ?? entry.summary}</span>
                        </Link>
                      );
                    })}
                  </Fragment>
                ))}
                {column[0][0] === "integrate" && (
                  <Link prefetch={false} className="mega__feature" href={link("/awards")}>
                    {panel === "produto" && <video src="/assets/catalog/media/globe-540.mp4" muted loop autoPlay playsInline preload="none" aria-hidden="true" />}
                    <span className="serif">— Mundpay Awards —</span><b>{localized.awardTeaser}</b><i>{localized.viewAwards + " "}<span aria-hidden="true">→</span></i>
                  </Link>
                )}
              </div>
            ))}
          </div>
          <div className="mega__foot"><span>{localized.everythingIncluded}</span><Link prefetch={false} href={link("/taxas")}>{localized.viewFees + " "}<span aria-hidden="true">→</span></Link></div>
        </div>
        <div className={"mega" + (panel === "global" ? " show" : "")} id="catalog-menu-global" hidden={panel !== "global"}>
          <div className="mega__search">
            <SearchIcon /><input type="search" placeholder={localized.searchMarkets} aria-label={localized.searchMarkets} value={search}
              ref={searchInput} onChange={(event) => setSearch(event.target.value)} /><kbd>/</kbd>
          </div>
          <div className="mega__grid mega__grid--global" data-lenis-prevent="">
            {Object.entries(regions).map(([key, name]) => {
              const items = matchingMarkets.filter((market) => market.region === key);
              return items.length > 0 && (
                <div key={key}><p className="mcol__h">{details?.regions[key] ?? name}</p>
                  {items.map((market) => (
                    <Link prefetch={false} className="mcountry" href={link(marketPath(market.slug))} aria-current={currentPage(marketPath(market.slug))} key={market.slug} onClick={closePanels}>
                      <Flag code={market.flag} />{marketDisplayName(market, details)}<small>{market.currency}</small>
                    </Link>
                  ))}
                </div>
              );
            })}
            {matchingMethods.length > 0 && (
              <div><p className="mcol__h">{localized.localMethods}</p>
                {matchingMethods.map(([name, id]) => <Link prefetch={false} className="mcountry" href={link(paymentMethodPath(id))} aria-current={currentPage(paymentMethodPath(id))} key={id} onClick={closePanels}>{name}</Link>)}
                <Link prefetch={false} className="mcountry mcountry--all" href={link("/metodos-de-pagamento")}>{localized.allMethods}</Link>
              </div>
            )}
            {!matchingMarkets.length && !matchingMethods.length && (
              <p className="mega__empty">{localized.noMarketsPrefix}{search}{localized.noMarketsSuffix + " "}<a href={contactHref} className="lima">{localized.talkToTeam}</a>.</p>
            )}
          </div>
          <div className="mega__foot"><span>{localized.globalReach}</span><Link prefetch={false} href={link("/cobertura")}>{localized.exploreGlobe + " "}<span aria-hidden="true">→</span></Link></div>
        </div>
        <div className={"mega" + (panel === "empresa" ? " show" : "")} id="catalog-menu-empresa" hidden={panel !== "empresa"}>
          <div className="mega__grid mega__grid--empresa">
            {companyLinks.map(([href, title, description], index) => (
              <a className="mega__card" href={link(href)} aria-current={currentPage(href)} key={title} style={{ "--k": index } as CSSProperties}>
                <b>{title}</b><span>{description}</span>
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6" /></svg>
              </a>
            ))}
          </div>
        </div>
        <nav className="sheet" id="catalog-sheet" aria-label={localized.mobileNavigation} hidden={!sheet} data-lenis-prevent=""
          onClick={(event) => { if (event.target instanceof Element && event.target.closest("a")) setSheet(false); }}>
          <details><summary>{localized.product}</summary>
            {productColumns.flatMap((column) => column.flatMap(([, slugs]) => slugs)).map((key) => (
              <Link prefetch={false} key={key} href={link("/" + key)} aria-current={currentPage("/" + key)}>{details?.entries[key]?.[0] ?? catalogBySlug.get(key)?.name}</Link>
            ))}
            <Link prefetch={false} href={link("/checkout#segmentos")}>{localized.whoItIsFor}</Link>
          </details>
          <details><summary>Global</summary><Link prefetch={false} href={link("/cobertura#paises")}>{localized.exploreCountries}</Link><Link prefetch={false} href={link("/metodos-de-pagamento")}>{localized.paymentMethods}</Link></details>
          {[["/taxas", localized.fees], ["/performance", localized.performance], ["/awards", "Awards"], [slug ? "/awards#sellers" : "#sellers", "Sellers"]].map(([href, label]) => (
            <a key={label} href={link(href)} aria-current={currentPage(href)}>{label}</a>
          ))}
          <details><summary>{localized.company}</summary>{companyLinks.map(([href, label]) => <a key={label} href={link(href)}>{label}</a>)}</details>
          {languageLinks.length > 0 && <details><summary>{localized.language}</summary><ul className="catalog-sheet-languages"><LanguageLinks links={languageLinks} locale={locale} close={() => setSheet(false)} /></ul></details>}
          <a href={ordersHref}>{localized.buyerArea}</a><a href={loginHref}>{localized.logIn}</a>
          <CatalogSignup className="btn btn--lima">{localized.createFreeAccount}</CatalogSignup>
        </nav>
      </header>
      <div className={"scrim" + (panel || sheet ? " show" : "")} onClick={() => { closePanels(); setSheet(false); }} aria-hidden="true" />
    </>
  );
}
