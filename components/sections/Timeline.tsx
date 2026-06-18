"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  ClipboardList,
  HeartHandshake,
  Search,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "@/components/shared/LanguageProvider";
import {
  SectionHeader,
  SectionWrapper,
} from "@/components/shared/SectionWrapper";

export function Timeline() {
  const { t } = useLanguage();

  const steps = [
    {
      icon: Calendar,
      title: t("timeline.step1Title", "Consultation"),
      description: t("timeline.step1Desc", "Share your concerns in a relaxed, judgment-free conversation."),
    },
    {
      icon: Search,
      title: t("timeline.step2Title", "Diagnosis"),
      description: t("timeline.step2Desc", "Thorough examination with digital imaging for accurate assessment."),
    },
    {
      icon: ClipboardList,
      title: t("timeline.step3Title", "Treatment Plan"),
      description: t("timeline.step3Desc", "Personalized plan with clear options, timeline, and pricing."),
    },
    {
      icon: Sparkles,
      title: t("timeline.step4Title", "Treatment"),
      description: t("timeline.step4Desc", "Expert care using the latest techniques and equipment."),
    },
    {
      icon: HeartHandshake,
      title: t("timeline.step5Title", "Aftercare"),
      description: t("timeline.step5Desc", "Follow-up support and guidance for lasting oral health."),
    },
  ];

  return (
    <SectionWrapper id="process">
      <SectionHeader
        eyebrow={t("timeline.eyebrow", "Your Journey")}
        title={t("timeline.title", "Treatment Process")}
        description={t("timeline.description", "A clear, comfortable path from your first visit to your best smile.")}
      />

      <div className="relative">
        <div className="absolute left-6 top-0 hidden h-full w-px bg-beige md:left-1/2 md:block" />

        <div className="space-y-8 md:space-y-0">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="relative md:flex md:items-center md:justify-between md:odd:flex-row-reverse"
            >
              <div className="hidden md:block md:w-[calc(50%-2rem)]" />

              <div className="absolute left-0 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-ivory md:left-1/2 md:-translate-x-1/2">
                <step.icon className="h-5 w-5 text-gold" />
              </div>

              <div className="ml-16 rounded-2xl border border-beige bg-ivory p-5 shadow-soft md:ml-0 md:w-[calc(50%-2rem)]">
                <span className="text-xs font-medium uppercase tracking-label text-gold">
                  {t("timeline.step", "Step")} {index + 1}
                </span>
                <h3 className="mt-1 font-display text-lg font-medium text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted-gray">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
