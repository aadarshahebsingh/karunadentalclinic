"use client";

import { Phone } from "lucide-react";

import { useLanguage } from "@/components/shared/LanguageProvider";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function EmergencyBanner() {
  const { t } = useLanguage();

  return (
    <section className="bg-charcoal py-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-xs font-medium uppercase tracking-label text-gold">
            {t("emergency.badge", "Emergency")}
          </p>
          <h2 className="mt-1 font-display text-xl font-medium text-ivory md:text-2xl">
            {t("emergency.title", "Dental Emergency? Call us now")}
          </h2>
          <p className="mt-1 text-sm text-ivory/70">
            {t("emergency.desc", "Same-day emergency slots available for urgent dental situations.")}
          </p>
        </div>
        <Button
          size="lg"
          className="bg-gold text-ivory hover:bg-gold-hover"
          asChild
        >
          <a href={`tel:${siteConfig.contact.phone}`}>
            <Phone className="h-4 w-4" />
            {t("emergency.callBtn", "Call Now:")} {siteConfig.contact.phone}
          </a>
        </Button>
      </div>
    </section>
  );
}
