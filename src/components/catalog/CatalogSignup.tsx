"use client";

import type { ComponentProps } from "react";
import { captureCampaignParams, withCampaignParams } from "@/libs/campaignParams";
import { signupHref } from "@/lib/catalog/links";

export function CatalogSignup({ href = signupHref, ...props }: ComponentProps<"a">) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        captureCampaignParams();
        if (!href.startsWith("#")) event.currentTarget.href = withCampaignParams(href);
      }}
    />
  );
}
