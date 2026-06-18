"use client";

import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";

import { useLanguage } from "@/components/shared/LanguageProvider";
import {
  SectionHeader,
  SectionWrapper,
  staggerContainer,
  staggerItem,
} from "@/components/shared/SectionWrapper";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { googleReviews } from "@/lib/testimonials";

export function GoogleReviews() {
  const { t } = useLanguage();

  return (
    <SectionWrapper id="reviews">
      <SectionHeader
        eyebrow={t("reviews.eyebrow", "Google Reviews")}
        title={t("reviews.title", "Rated by Our Community")}
        description={t("reviews.ratingSummary", "See what patients are saying about their experience at Karuna Dental Clinic.")}
      />

      <motion.div
        className="grid gap-6 md:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {googleReviews.map((review) => {
          const keyPrefix = review.id.replace("-", ""); // converts gr-1 to gr1
          return (
            <motion.div
              key={review.id}
              variants={staggerItem}
              className="rounded-2xl border border-beige bg-ivory p-6 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-charcoal">
                    {t(`reviews.${keyPrefix}Name`, review.name)}
                  </p>
                  <p className="text-xs text-muted-gray">
                    {t(`reviews.${keyPrefix}Date`, review.date)}
                  </p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                  ))}
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-gray">
                {t(`reviews.${keyPrefix}Snippet`, review.snippet)}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-8 text-center">
        <Button variant="outline" asChild>
          <a
            href={siteConfig.contact.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("reviews.seeAll", "See all reviews on Google")}
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </SectionWrapper>
  );
}
