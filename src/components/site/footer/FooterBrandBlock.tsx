import { SiteLogo } from "@/components/site/SiteLogo";
import type { footer } from "@/lib/site/locales/en/footer";
import { appStoreHref, playStoreHref, socialLinks } from "./footerData";
import { FooterSeparator } from "./FooterSeparator";
import { FooterSocialLink } from "./FooterSocialLink";
import { FooterStoreButton } from "./FooterStoreButton";

export function FooterBrandBlock({ labels }: { labels: typeof footer }) {
  const notice = labels.regulatoryNotice.split(/(<strong>[^<]+<\/strong>)/);

  return (
    <div className="flex flex-col items-center min-[811px]:items-start">
      <SiteLogo href="#header" className="h-[30px] w-auto" />
      <div className="mt-7 flex items-center gap-8 text-white/65 min-[1201px]:mt-[33px]">
        {socialLinks.map((social) => (
          <FooterSocialLink key={social.icon} {...social} />
        ))}
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-[10px] min-[811px]:hidden">
        <FooterStoreButton href={appStoreHref} label="App Store" icon="apple" />
        <FooterStoreButton href={playStoreHref} label="Play Store" icon="play" />
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-[14px] font-normal leading-none text-mundpay-cream/35 min-[811px]:justify-start min-[1201px]:mt-13 min-[1201px]:gap-4.5">
        <span>&copy;2026</span>
        <FooterSeparator />
        <span>MUNDPAY</span>
        <FooterSeparator />
        <span>{labels.copyright.allRightsReserved}</span>
      </div>
      <p className="mt-6 max-w-lg text-center text-xs leading-relaxed text-mundpay-cream/65 min-[811px]:text-left">
        {notice.map((part) => part.startsWith("<strong>")
          ? <strong key={part} className="font-semibold">{part.slice(8, -9)}</strong>
          : part)}
      </p>
    </div>
  );
}
