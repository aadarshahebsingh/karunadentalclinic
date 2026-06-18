"use client";

import { MessageCircle, Phone } from "lucide-react";

import { useLanguage } from "@/components/shared/LanguageProvider";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp-message";

export function FloatingActions() {
  const { t } = useLanguage();
  
  const whatsappUrl = buildWhatsAppUrl(
    t("contact.whatsappFloatMessage", `Hello ${siteConfig.name}, I'd like to inquire about your services.`)
  );

  return (
    <div className="fixed bottom-24 right-4 z-40 flex flex-col gap-3 md:bottom-6">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-ivory shadow-soft-md transition-transform hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" />
        <MessageCircle className="relative h-6 w-6" />
      </a>
      <a
        href={`tel:${siteConfig.contact.phone}`}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-beige bg-ivory text-charcoal shadow-soft transition-transform hover:scale-105 hover:border-gold"
        aria-label="Call now"
      >
        <Phone className="h-5 w-5 text-gold" />
      </a>
    </div>
  );
}
