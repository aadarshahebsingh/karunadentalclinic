"use client";

import { motion } from "framer-motion";
import { Award, Heart, Shield, Users } from "lucide-react";
import Image from "next/image";

import { useLanguage } from "@/components/shared/LanguageProvider";
import {
  SectionHeader,
  SectionWrapper,
  staggerContainer,
  staggerItem,
} from "@/components/shared/SectionWrapper";

export function About() {
  const { t } = useLanguage();

  const differentiators = [
    {
      icon: Heart,
      title: t("about.card1Title", "Patient-First Care"),
      description: t("about.card1Desc", "Every treatment plan is tailored to your comfort and goals."),
    },
    {
      icon: Shield,
      title: t("about.card2Title", "Sterile & Safe"),
      description: t("about.card2Desc", "Hospital-grade sterilization and strict hygiene protocols."),
    },
    {
      icon: Award,
      title: t("about.card3Title", "Expert Team"),
      description: t("about.card3Desc", "Specialists with advanced training and 15+ years experience."),
    },
    {
      icon: Users,
      title: t("about.card4Title", "Family Friendly"),
      description: t("about.card4Desc", "Gentle care for all ages, from toddlers to seniors."),
    },
  ];

  return (
    <SectionWrapper id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-beige shadow-soft-md"
        >
          <Image
            src="/images/clinic/clinic-1.svg"
            alt="Karuna Dental Clinic team"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>

        <div>
          <SectionHeader
            eyebrow={t("about.eyebrow", "About Us")}
            title={t("about.title", "Karuna Dental Clinic")}
            description={t("about.description", "Founded on the belief that dental care should feel warm, not intimidating. We combine clinical excellence with a spa-like atmosphere where every patient is treated like family.")}
            align="left"
          />

          <motion.div
            className="space-y-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {differentiators.map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                className="flex gap-4 rounded-2xl border border-beige bg-ivory p-4 shadow-soft"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15">
                  <item.icon className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-medium text-charcoal">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-gray">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
