import Image from "next/image";
import type { PaymentMethod } from "@/lib/catalog/types";

type BrandMarkProps = {
  method: Pick<PaymentMethod, "logo" | "background" | "initials">;
  size?: "sm" | "lg";
};

export function BrandMark({ method, size = "sm" }: BrandMarkProps) {
  const hex = method.background.replace("#", "");
  const rgb = parseInt(hex.length === 3 ? [...hex].map((character) => character.repeat(2)).join("") : hex, 16);
  const brightness = .299 * (rgb >> 16 & 255) + .587 * (rgb >> 8 & 255) + .114 * (rgb & 255);
  return (
    <span className={"mlogo mlogo--" + size} aria-hidden="true">
      {method.logo ? (
        <Image alt="" width={size === "lg" ? 88 : 40} height={size === "lg" ? 62 : 25}
          loading={size === "lg" ? "eager" : "lazy"} src={"/assets/catalog/brands/" + method.logo + ".svg"} />
      ) : (
        <b style={{ backgroundColor: method.background, color: brightness > 158 ? "#11160b" : "#fff" }}>{method.initials}</b>
      )}
    </span>
  );
}
