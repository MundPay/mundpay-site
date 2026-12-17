"use client";

import type { ComponentProps } from "react";
import { captureCampaignParams, withCampaignParams } from "@/libs/campaignParams";
import { signupHref } from "@/lib/catalog/links";

export function CatalogSignup(props: Omit<ComponentProps<"a">, "href" | "onClick">) {
  return (
    <a
      {...props}
      href={signupHref}
      onClick={(event) => {
        captureCampaignParams();
        event.currentTarget.href = withCampaignParams(signupHref);
      }}
    />
  );
}
