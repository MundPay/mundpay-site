import Image from "next/image";
import Link from "next/link";
import { mundpayAssets } from "@/assets/mundpayAssets";

type SiteLogoProps = {
  href: string;
  className?: string;
  dark?: boolean;
};

export function SiteLogo({ href, className, dark = false }: SiteLogoProps) {
  return (
    <Link href={href} className="inline-flex shrink-0 items-center">
      <Image
        src={dark ? mundpayAssets.logoBlack : mundpayAssets.logoWhite}
        alt="Mundpay"
        width={144}
        height={24}
        className={className ?? "h-auto w-36"}
      />
    </Link>
  );
}
