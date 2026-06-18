"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";

import { useLanguage } from "@/components/shared/LanguageProvider";
import { useAppointment } from "@/components/appointment/AppointmentProvider";
import {
  SectionHeader,
  SectionWrapper,
} from "@/components/shared/SectionWrapper";
import { Button } from "@/components/ui/button";
import { doctors } from "@/lib/doctors";

export function Doctors() {
  const { t } = useLanguage();
  const { openAppointment } = useAppointment();
  const doctor = doctors[0];

  if (!doctor) return null;

  return (
    <SectionWrapper id="doctors" background="beige">
      <SectionHeader
        eyebrow={t("doctors.eyebrow", "Our Expert")}
        title={t("doctors.title", "Meet Our Chief Dentist")}
        description={t("doctors.description", "Expert care personalized for your comfort.")}
      />

      <div className="mx-auto max-w-5xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Image with beautiful background accents */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
          >
            <div className="absolute -inset-3 rotate-2 rounded-[2rem] border border-gold/30 bg-gold/5" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-beige bg-ivory shadow-soft-md">
              <Image
                src={doctor.image}
                alt={doctor.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>
          </motion.div>

          {/* Right Column: Bio Details, Quote, and Specialties */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-7"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                {t("doctors.badge", "Chief Dentist & Founder")}
              </span>
              <h3 className="mt-2 font-display text-3xl font-medium text-charcoal sm:text-4xl">
                {t("doctors.doctorName", doctor.name)}
              </h3>
              <p className="mt-1 text-sm font-medium text-muted-gray">
                {t("doctors.qualification", doctor.qualification)}
              </p>
            </div>

            <div className="relative border-l-2 border-gold/30 pl-4 py-1">
              <p className="font-display text-lg italic text-charcoal/80">
                &ldquo;{t("doctors.quote", doctor.quote)}&rdquo;
              </p>
            </div>

            <p className="text-base leading-relaxed text-muted-gray">
              {t(
                "doctors.bio",
                "Dr. Karun is a skilled dental surgeon dedicated to providing world-class dental care with a gentle touch. Specializing in advanced oral surgeries, implants, and cosmetic smiles, he uses cutting-edge dental technology to ensure a painless, comfortable experience for every patient in Ranchi."
              )}
            </p>

            <div className="space-y-3">
              <h4 className="font-medium text-charcoal">
                {t("doctors.expertiseTitle", "Core Areas of Expertise:")}
              </h4>
              <ul className="grid gap-3 sm:grid-cols-2 text-sm text-muted-gray">
                {[
                  t("doctors.exp1", "Single Sitting Root Canal (RCT)"),
                  t("doctors.exp2", "Advanced Dental Implants"),
                  t("doctors.exp3", "Cosmetic Smile Makeovers"),
                  t("doctors.exp4", "Wisdom Tooth & Surgical Extractions"),
                ].map((exp, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-gold" />
                    <span>{exp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <Button
                size="lg"
                onClick={(e) => openAppointment(doctor.name, e.currentTarget)}
              >
                {t("doctors.cta", "Book Consultation with Dr. Karun")}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
