"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { useAppointment } from "@/components/appointment/AppointmentProvider";
import { useLanguage } from "@/components/shared/LanguageProvider";
import {
  SectionHeader,
  SectionWrapper,
  staggerContainer,
  staggerItem,
} from "@/components/shared/SectionWrapper";
import { Button } from "@/components/ui/button";
import {
  serviceCategories,
  servicesByCategory,
  type ServiceCategory,
} from "@/lib/services";
import { cn } from "@/lib/utils";

export function Services() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>(
    "General Dentistry"
  );
  const { openAppointment } = useAppointment();
  const { t } = useLanguage();

  const activeServices = servicesByCategory[activeCategory] ?? [];

  const getCategoryKey = (cat: ServiceCategory) => {
    switch (cat) {
      case "General Dentistry": return "general";
      case "Cosmetic Dentistry": return "cosmetic";
      case "Restorative Dentistry": return "restorative";
      case "Root Canal Treatments": return "rct";
      case "Implants": return "implants";
      case "Orthodontics": return "orthodontics";
      case "Pediatric Dentistry": return "pediatric";
      case "Oral Surgery": return "surgery";
      case "Preventive Care": return "preventive";
      case "Emergency Dentistry": return "emergency";
      default: return "general";
    }
  };

  return (
    <SectionWrapper id="services">
      <SectionHeader
        eyebrow={t("services.eyebrow", "What We Offer")}
        title={t("services.title", "Our Dental Services")}
        description={t("services.description", "Comprehensive care across every specialty — from routine checkups to complete smile transformations.")}
      />

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {serviceCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-all duration-300",
              activeCategory === category
                ? "border-gold bg-gold text-ivory shadow-soft"
                : "border-beige bg-ivory text-charcoal hover:border-gold/50 hover:bg-beige/50"
            )}
          >
            {t(`services.${getCategoryKey(category)}`, category.replace(" Dentistry", "").replace(" Treatments", "").replace(" Care", ""))}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {activeServices.map((service) => {
            const localizedName = t(`services.${service.slug}.name`, service.name);
            const localizedDescription = t(`services.${service.slug}.description`, service.description);

            return (
              <motion.div
                key={service.slug}
                variants={staggerItem}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group rounded-2xl border border-beige bg-ivory p-6 shadow-soft transition-shadow hover:shadow-soft-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 transition-colors group-hover:bg-gold/25">
                  <service.icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="mt-4 font-display text-lg font-medium text-charcoal">
                  {localizedName}
                </h3>
                <p className="mt-2 text-sm text-muted-gray">{localizedDescription}</p>
                <Button
                  variant="ghost"
                  className="mt-4 px-0 hover:bg-transparent hover:text-gold"
                  onClick={(e) => openAppointment(service.name, e.currentTarget)}
                >
                  {t("services.learnMore", "Learn More →")}
                </Button>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </SectionWrapper>
  );
}
