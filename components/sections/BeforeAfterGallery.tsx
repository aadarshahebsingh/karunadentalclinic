"use client";

import { useMemo, useState } from "react";

import { useLanguage } from "@/components/shared/LanguageProvider";
import { GalleryGrid } from "@/components/shared/Lightbox";
import {
  SectionHeader,
  SectionWrapper,
} from "@/components/shared/SectionWrapper";
import {
  beforeAfterCategories,
  beforeAfterImages,
} from "@/lib/gallery";
import { cn } from "@/lib/utils";

export function BeforeAfterGallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const { t } = useLanguage();

  const filteredImages = useMemo(() => {
    if (activeFilter === "All") return beforeAfterImages;
    return beforeAfterImages.filter((img) => img.category === activeFilter);
  }, [activeFilter]);

  return (
    <SectionWrapper id="gallery" background="beige">
      <SectionHeader
        eyebrow={t("gallery.eyebrow", "Results")}
        title={t("gallery.title", "Before & After Gallery")}
        description={t("gallery.description", "Real transformations from our patients — results may vary based on individual cases.")}
      />

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {beforeAfterCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-all duration-300",
              activeFilter === category
                ? "border-gold bg-gold text-ivory"
                : "border-beige bg-ivory text-charcoal hover:border-gold/50"
            )}
          >
            {t(`gallery.${category.toLowerCase()}`, category)}
          </button>
        ))}
      </div>

      <GalleryGrid
        images={filteredImages.map((img) => ({
          src: img.src,
          alt: t(`gallery.${img.id}`, img.alt),
        }))}
      />
    </SectionWrapper>
  );
}
