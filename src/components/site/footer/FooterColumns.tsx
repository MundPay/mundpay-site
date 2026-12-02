import Link from "next/link";
import type { SiteLocale } from "@/lib/site/locales";
import type { footer } from "@/lib/site/locales/en/footer";
import { localizeHref } from "@/lib/site/routes";
import { appStoreHref, playStoreHref } from "./footerData";
import { FooterStoreButton } from "./FooterStoreButton";

type FooterColumnsProps = {
  labels: typeof footer.columns;
  locale: SiteLocale;
};

const footerLinkClass = "text-[14px] font-normal leading-none text-mundpay-cream/65 transition-colors hover:text-mundpay-cream";

export function FooterColumns({ labels, locale }: FooterColumnsProps) {
  const columns = [
    {
      key: "legal",
      title: labels.legal.title,
      links: [
        ["/pagamentos-e-taxas", labels.legal.links.paymentsAndFees],
        ["/termos-de-uso", labels.legal.links.terms],
        ["/politica-de-privacidade", labels.legal.links.privacy],
        ["/refund-policy", labels.legal.links.refundPolicy],
        ["/canal-de-denuncias", labels.legal.links.reporting],
      ],
    },
    {
      key: "contact",
      title: labels.contact.title,
      links: [
        ["/help", labels.contact.links.help],
        ["https://api.whatsapp.com/send/?phone=%2B5521988294968&text&type=phone_number&app_absent=0", labels.contact.links.whatsapp],
        ["mailto:suporte@mundpay.com", labels.contact.links.email],
      ],
    },
    {
      key: "site",
      title: labels.site.title,
      links: [
        ["/", labels.site.links.home],
        ["/#cobertura", labels.site.links.globalSales],
        ["/#taxas", labels.site.links.taxes],
        ["https://mundpay.com/blog", labels.site.links.blog],
      ],
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-x-12 gap-y-10 min-[811px]:grid-cols-3 min-[811px]:gap-5 min-[1201px]:grid-cols-[190px_165px_150px]">
      {columns.map(({ key, title, links }) => (
        <nav key={key} aria-label={title} className={key === "legal" ? "col-span-2 min-[811px]:col-span-1" : undefined}>
          <h2 className="text-[12px] font-normal uppercase leading-none tracking-[0.06em] text-mundpay-cream/40">
            {title}
          </h2>
          <ul className="mt-6 flex flex-col gap-6 min-[1201px]:mt-7 min-[1201px]:gap-7">
            {links.map(([href, label]) => (
              <li key={href} className="leading-none">
                {href.startsWith("/") ? (
                  <Link href={localizeHref(href, locale)} className={footerLinkClass}>{label}</Link>
                ) : (
                  <a
                    href={href}
                    target={href.startsWith("https:") ? "_blank" : undefined}
                    rel={href.startsWith("https:") ? "noopener noreferrer" : undefined}
                    className={footerLinkClass}
                  >
                    {label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          {key === "site" && (
            <div className="mt-6 hidden flex-wrap gap-[10px] min-[811px]:flex min-[811px]:flex-col min-[1201px]:mt-7">
              <FooterStoreButton href={appStoreHref} label="App Store" icon="apple" />
              <FooterStoreButton href={playStoreHref} label="Play Store" icon="play" />
            </div>
          )}
        </nav>
      ))}
    </div>
  );
}
