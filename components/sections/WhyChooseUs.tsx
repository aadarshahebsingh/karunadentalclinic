"use client";

import { motion } from "framer-motion";
import {
  Clock,
  CreditCard,
  Heart,
  Shield,
  Smile,
  Zap,
} from "lucide-react";

import { useLanguage } from "@/components/shared/LanguageProvider";
import {
  SectionHeader,
  SectionWrapper,
  staggerContainer,
  staggerItem,
} from "@/components/shared/SectionWrapper";

export function WhyChooseUs() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Heart,
      title: t("whyChooseUs.f1Title", "Painless Treatments"),
      description: t("whyChooseUs.f1Desc", "Advanced anesthesia and gentle techniques for comfortable care."),
    },
    {
      icon: Shield,
      title: t("whyChooseUs.f2Title", "Sterile Equipment"),
      description: t("whyChooseUs.f2Desc", "Hospital-grade sterilization with single-use materials when needed."),
    },
    {
      icon: CreditCard,
      title: t("whyChooseUs.f3Title", "Transparent Pricing"),
      description: t("whyChooseUs.f3Desc", "Clear cost estimates before treatment — no hidden surprises."),
    },
    {
      icon: Zap,
      title: t("whyChooseUs.f4Title", "Emergency Availability"),
      description: t("whyChooseUs.f4Desc", "Same-day emergency slots for urgent dental situations."),
    },
    {
      icon: Smile,
      title: t("whyChooseUs.f5Title", "Insurance Friendly"),
      description: t("whyChooseUs.f5Desc", "We work with major insurance providers for hassle-free claims."),
    },
    {
      icon: Clock,
      title: t("whyChooseUs.f6Title", "Comfortable Environment"),
      description: t("whyChooseUs.f6Desc", "Spa-like ambiance with music, aromatherapy, and warm hospitality."),
    },
  ];

  return (
    <SectionWrapper id="why-us" background="beige">
      <SectionHeader
        eyebrow={t("whyChooseUs.eyebrow", "Why Karuna")}
        title={t("whyChooseUs.title", "Why Choose Us")}
        description={t("whyChooseUs.description", "We go beyond dentistry to create an experience you'll actually look forward to.")}
      />

      <motion.div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {features.map((feature) => (
          <motion.div
            key={feature.title}
            variants={staggerItem}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-beige bg-ivory p-6 shadow-soft"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15">
              <feature.icon className="h-5 w-5 text-gold" />
            </div>
            <h3 className="mt-4 font-display text-lg font-medium text-charcoal">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-gray">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
