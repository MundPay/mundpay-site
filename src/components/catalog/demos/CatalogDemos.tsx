import { AffiliateDemo } from "./AffiliateDemo";
import { AiDemo } from "./AiDemo";
import { AwardsGallery } from "./AwardsGallery";
import { CompanyOffices } from "./CompanyOffices";
import { CoverageGlobe } from "./CoverageGlobe";
import { DashboardDemo } from "./DashboardDemo";
import { DeveloperDemo } from "./DeveloperDemo";
import { DigitalWalletDemo } from "./DigitalWalletDemo";
import { DirectResponseDemo } from "./DirectResponseDemo";
import { FeesCalculator } from "./FeesCalculator";
import { MarketplaceDemo } from "./MarketplaceDemo";
import { MembershipDemo } from "./MembershipDemo";
import { OrderBumpDemo } from "./OrderBumpDemo";
import { PaymentLinkDemo } from "./PaymentLinkDemo";
import { PerformanceCalculator } from "./PerformanceCalculator";
import { ReportsDemo } from "./ReportsDemo";
import { RiskDemo } from "./RiskDemo";
import { SalesFunnelDemo } from "./SalesFunnelDemo";
import { SalesProof } from "./SalesProof";
import { SalesSegments } from "./SalesSegments";
import { SellerCarousel } from "./SellerCarousel";
import { SmartMultitryDemo } from "./SmartMultitryDemo";
import { SubscriptionsDemo } from "./SubscriptionsDemo";
import { WorldPaymentsDemo } from "./WorldPaymentsDemo";

const components = {
  segments: SalesSegments,
  "payment-links": PaymentLinkDemo,
  bump: OrderBumpDemo,
  funnels: SalesFunnelDemo,
  marketplace: MarketplaceDemo,
  "direct-response": DirectResponseDemo,
  multitry: SmartMultitryDemo,
  wallets: DigitalWalletDemo,
  risk: RiskDemo,
  subscriptions: SubscriptionsDemo,
  affiliates: AffiliateDemo,
  members: MembershipDemo,
  dashboard: DashboardDemo,
  reports: ReportsDemo,
  ai: AiDemo,
  performance: PerformanceCalculator,
  pricing: FeesCalculator,
  coverage: CoverageGlobe,
  "methods-explorer": WorldPaymentsDemo,
  api: DeveloperDemo,
  companies: CompanyOffices,
  proof: SalesProof,
  sellers: SellerCarousel,
  awards: AwardsGallery,
};

export function CatalogDemos({ demos }: { demos: string[] }) {
  return (
    <div className="demos" id="demo">
      {demos.map((name) => {
        const Demo = components[name as keyof typeof components];
        return Demo ? <Demo key={name} /> : null;
      })}
    </div>
  );
}
