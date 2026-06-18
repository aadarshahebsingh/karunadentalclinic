"use client";

import { motion } from "framer-motion";

import { useLanguage } from "@/components/shared/LanguageProvider";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import {
  SectionWrapper,
  staggerContainer,
  staggerItem,
} from "@/components/shared/SectionWrapper";
import { siteConfig } from "@/lib/site-config";

export function TrustMetrics() {
  const { t } = useLanguage();

  const metrics = [
    {
      label: t("trust.happyPatients", "Happy Patients"),
      value: siteConfig.trustMetrics.happyPatients,
      suffix: "+",
    },
    {
      label: t("trust.yearsExperience", "Years Experience"),
      value: siteConfig.trustMetrics.yearsExperience,
      suffix: "+",
    },
    {
      label: t("trust.successfulTreatments", "Successful Treatments"),
      value: siteConfig.trustMetrics.successfulTreatments,
      suffix: "+",
    },
    {
      label: t("trust.googleRating", "Google Rating"),
      value: siteConfig.trustMetrics.googleRating,
      suffix: "★",
      decimals: 1,
    },
  ];

  return (
    <SectionWrapper background="beige">
      <motion.div
        className="grid grid-cols-2 gap-8 lg:grid-cols-4"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {metrics.map((metric) => (
          <motion.div
            key={metric.label}
            variants={staggerItem}
            className="text-center"
          >
            <p className="font-display text-3xl font-medium text-charcoal md:text-4xl">
              <AnimatedCounter
                value={metric.value}
                suffix={metric.suffix}
                decimals={metric.decimals}
              />
            </p>
            <p className="mt-2 text-sm text-muted-gray">{metric.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
