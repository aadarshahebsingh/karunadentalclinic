"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Image from "next/image";

import { useAppointment } from "@/components/appointment/AppointmentProvider";
import { useLanguage } from "@/components/shared/LanguageProvider";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp-message";

const badgeVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.6 + i * 0.15, duration: 0.4 },
  }),
};

export function Hero() {
  const { openAppointment } = useAppointment();
  const { t } = useLanguage();
  
  const whatsappUrl = buildWhatsAppUrl(
    t("contact.whatsappFloatMessage", `Hello ${siteConfig.name}, I'd like to chat about dental care.`)
  );

  const trustBadges = [
    t("hero.badge1", "15+ Years"),
    t("hero.badge2", "10,000+ Smiles"),
    t("hero.badge3", "4.9★ Google Rating"),
  ];

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero/teeth2.jpg"
          alt="Karuna Dental Clinic interior"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/85 to-cream/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xs font-medium uppercase tracking-label text-gold"
          >
            {t("hero.eyebrow", siteConfig.hero.eyebrow)}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-medium leading-[1.1] text-charcoal sm:text-5xl lg:text-6xl"
          >
            {t("hero.headline", siteConfig.hero.headline)}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg leading-relaxed text-muted-gray"
          >
            {t("hero.subtext", siteConfig.hero.subtext)}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Button
              size="lg"
              onClick={(e) => openAppointment(undefined, e.currentTarget)}
            >
              {t("hero.bookBtn", "Book Appointment")}
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                {t("contact.sendBtn", "Chat on WhatsApp")}
              </a>
            </Button>
          </motion.div>

          <div className="mt-10 flex flex-wrap gap-3">
            {trustBadges.map((badge, i) => (
              <motion.div
                key={badge}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={badgeVariants}
                className="rounded-full border border-beige bg-ivory/80 px-4 py-2 text-sm font-medium text-charcoal shadow-soft backdrop-blur-sm"
              >
                {badge}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
