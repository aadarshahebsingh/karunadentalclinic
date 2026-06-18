"use client";

import { useLanguage } from "@/components/shared/LanguageProvider";
import { GalleryGrid } from "@/components/shared/Lightbox";
import {
  SectionHeader,
  SectionWrapper,
} from "@/components/shared/SectionWrapper";
import { clinicImages } from "@/lib/gallery";

export function ClinicGallery() {
  const { t } = useLanguage();

  return (
    <SectionWrapper id="clinic-gallery">
      <SectionHeader
        eyebrow={t("gallery.clinicEyebrow", "Our Space")}
        title={t("gallery.clinicTitle", "Clinic Tour")}
        description={t("gallery.clinicDesc", "Explore our modern, clean, and welcoming clinic designed for your peace of mind.")}
      />

      <GalleryGrid
        images={clinicImages.map((img) => ({
          src: img.src,
          alt: t(`gallery.${img.id}`, img.alt),
        }))}
      />
    </SectionWrapper>
  );
}
