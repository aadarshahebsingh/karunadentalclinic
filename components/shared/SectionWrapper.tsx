"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
};

interface SectionWrapperProps {
  id?: string;
  className?: string;
  children: ReactNode;
  background?: "cream" | "beige" | "ivory";
}

export function SectionWrapper({
  id,
  className,
  children,
  background = "cream",
}: SectionWrapperProps) {
  const bgClass = {
    cream: "bg-cream",
    beige: "bg-beige",
    ivory: "bg-ivory",
  }[background];

  return (
    <motion.section
      id={id}
      className={cn("py-12 md:py-20", bgClass, className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={containerVariants}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </motion.section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 max-w-3xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-medium uppercase tracking-label text-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-medium leading-tight text-charcoal md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-gray md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
  },
};
