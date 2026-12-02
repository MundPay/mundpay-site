import type { Language } from "@/lib/site/locales";
import type { SiteHeaderProps } from "@/components/site/header/SiteHeader";
import { FooterSection } from "@/components/site/footer/FooterSection";
import { SiteShell } from "@/components/layout/SiteShell";
import { SiteTranslations } from "@/components/site/SiteTranslations";
import { HomeIntro } from "./HomeIntro";
import { HeroBackground } from "./HeroBackground";
import { DashboardPreview } from "./dashboard/DashboardPreview";
import { StatsMarquee } from "./StatsMarquee";
import { AppDownloadSection } from "./app-download/AppDownloadSection";
import { AwardsSection } from "./awards/AwardsSection";
import { BlogCarouselSection } from "./blog-carousel/BlogCarouselSection";
import { BenefitsSection } from "./benefits/BenefitsSection";
import { CustomerStoriesSection } from "./customer-stories/CustomerStoriesSection";
import { EarningsCtaSection } from "./earnings-cta/EarningsCtaSection";
import { FeaturesSection } from "./features/FeaturesSection";
import { GlobalSalesSection } from "./global-sales/GlobalSalesSection";
import { IntegrationsSection } from "./integrations/IntegrationsSection";
import { LoyaltySecuritySection } from "./loyalty-security/LoyaltySecuritySection";
import { PricingSection } from "./pricing/PricingSection";
import { SuccessPlatformSection } from "./success-platform/SuccessPlatformSection";
import "./home.css";

export async function HomePage({ route, locale, query }: Pick<SiteHeaderProps, "route" | "locale" | "query">) {
  const language: Language = locale === "en" ? "en" : "pt-BR";
  const { home } = language === "en"
    ? await import("@/lib/site/locales/en/home")
    : await import("@/lib/site/locales/pt-BR/home");

  return (
    <SiteTranslations key={language} language={language} messages={{ home }}>
      <SiteShell>
        <div className="relative z-10 bg-mundpay-ink">
          <HomeIntro route={route} locale={locale} query={query} background={<HeroBackground />}>
            <DashboardPreview />
            <StatsMarquee />
          </HomeIntro>
          <BenefitsSection />
          <FeaturesSection />
          <LoyaltySecuritySection />
          <EarningsCtaSection />
          <GlobalSalesSection />
          <PricingSection />
          <AwardsSection />
          <SuccessPlatformSection />
          <IntegrationsSection />
          <CustomerStoriesSection />
          <AppDownloadSection />
          <BlogCarouselSection />
        </div>
        <FooterSection locale={locale} />
      </SiteShell>
    </SiteTranslations>
  );
}
