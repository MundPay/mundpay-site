"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode } from "react";
import { SiteHeader, type SiteHeaderProps } from "@/components/site/header/SiteHeader";
import { captureCampaignParams } from "@/libs/campaignParams";
import { AnnouncementBar } from "./AnnouncementBar";
import { HeroCopy } from "./HeroCopy";

const LeadCaptureModal = dynamic(() => import("@/components/lp/LeadCaptureModal").then((module) => module.LeadCaptureModal));
const StartNowModal = dynamic(() => import("./StartNowModal").then((module) => module.StartNowModal));

export function HomeIntro({
  route,
  locale,
  query,
  background,
  children,
}: Pick<SiteHeaderProps, "route" | "locale" | "query"> & {
  background: ReactNode;
  children: ReactNode;
}) {
  const [modal, setModal] = useState<"lead" | "profile" | null>(null);
  const openLead = () => setModal("lead");
  const openStart = () => setModal(route.kind === "campaign" ? "lead" : "profile");
  const closeModal = () => setModal(null);

  useEffect(() => {
    captureCampaignParams();
  }, [query]);

  return (
    <>
      <AnnouncementBar onClick={openLead} />
      <section className="relative mx-auto w-full max-w-300">
        {background}
        <SiteHeader route={route} locale={locale} query={query} onStartNow={openStart} />
        <HeroCopy onStartNow={openStart} />
        {children}
      </section>
      {modal === "lead" && <LeadCaptureModal isOpen onClose={closeModal} />}
      {modal === "profile" && <StartNowModal isOpen onClose={closeModal} />}
    </>
  );
}
