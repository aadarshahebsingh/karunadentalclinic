"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";

import { useLanguage } from "@/components/shared/LanguageProvider";
import {
  SectionHeader,
  SectionWrapper,
} from "@/components/shared/SectionWrapper";
import { testimonials } from "@/lib/testimonials";

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { t } = useLanguage();

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isPaused, next]);

  const testimonial = testimonials[current];

  return (
    <SectionWrapper id="testimonials" background="beige">
      <SectionHeader
        eyebrow={t("testimonials.eyebrow", "Patient Stories")}
        title={t("testimonials.title", "Loved by Patients")}
        description={t("testimonials.description", "Hear from the people who trust us with their smiles.")}
      />

      <div
        className="relative mx-auto max-w-3xl"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-beige bg-ivory p-8 shadow-soft-md md:p-12"
          >
            <div className="flex flex-col items-center text-center">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-gold/30">
                <Image
                  src={testimonial.image}
                  alt={t(`testimonials.t${testimonial.id}Name`, testimonial.name)}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-6 text-lg leading-relaxed text-charcoal">
                &ldquo;{t(`testimonials.t${testimonial.id}Quote`, testimonial.quote)}&rdquo;
              </p>
              <p className="mt-4 font-medium text-charcoal">
                {t(`testimonials.t${testimonial.id}Name`, testimonial.name)}
              </p>
              {testimonial.treatment && (
                <p className="mt-1 text-sm text-muted-gray">
                  {t(`testimonials.t${testimonial.id}Treatment`, testimonial.treatment)}
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="rounded-full border border-beige bg-ivory p-2 transition-colors hover:border-gold"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5 text-charcoal" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 w-2 rounded-full transition-colors ${
                  i === current ? "bg-gold" : "bg-beige"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="rounded-full border border-beige bg-ivory p-2 transition-colors hover:border-gold"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5 text-charcoal" />
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}
