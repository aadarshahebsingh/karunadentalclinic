"use client";

import Link from "next/link";
import { Globe, MapPin, Phone, Share2 } from "lucide-react";

import { useLanguage } from "@/components/shared/LanguageProvider";
import { siteConfig } from "@/lib/site-config";
import { serviceCategories, type ServiceCategory } from "@/lib/services";

export function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { href: "#about", label: t("nav.about", "About Us") },
    { href: "#services", label: t("nav.services", "Services") },
    { href: "#gallery", label: t("nav.gallery", "Gallery") },
    { href: "#testimonials", label: t("nav.testimonials", "Testimonials") },
    { href: "#faq", label: t("nav.faq", "FAQ") },
    { href: "#contact", label: t("nav.contact", "Contact") },
  ];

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
    <footer className="border-t border-beige bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-display text-xl font-medium">{siteConfig.name}</h3>
            <p className="mt-2 text-sm text-ivory/70">
              {t("hero.tagline", siteConfig.tagline)}
            </p>
            <div className="mt-4 flex gap-3">
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-ivory/10 p-2 transition-colors hover:bg-gold/20"
                  aria-label="Instagram"
                >
                  <Share2 className="h-4 w-4 text-gold" />
                </a>
              )}
              {siteConfig.social.facebook && (
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-ivory/10 p-2 transition-colors hover:bg-gold/20"
                  aria-label="Facebook"
                >
                  <Globe className="h-4 w-4 text-gold" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-label text-gold">
              {t("nav.menu", "Quick Links")}
            </h4>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-label text-gold">
              {t("nav.services", "Services")}
            </h4>
            <ul className="mt-4 space-y-2">
              {serviceCategories.slice(0, 6).map((category) => (
                <li key={category}>
                  <Link
                    href="#services"
                    className="text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    {t(`services.${getCategoryKey(category)}`, category)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-label text-gold">
              {t("nav.contact", "Contact")}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-ivory/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {siteConfig.contact.address.line1}
                  <br />
                  {siteConfig.contact.address.line2}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold" />
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-gold">
                  {siteConfig.contact.phone}
                </a>
              </li>
            </ul>
            <div className="mt-4 space-y-1 text-sm text-ivory/70">
              <p className="text-xs font-medium uppercase tracking-label text-gold mb-1">
                {t("contact.hoursLabel", "Business Hours")}
              </p>
              <p>{siteConfig.businessHours.weekdays.label}</p>
              <p>{siteConfig.businessHours.saturday.label}</p>
              <p>{siteConfig.businessHours.sunday.label}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-ivory/10 pt-8 text-center">
          <p className="text-xs text-ivory/50">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="mt-1 text-xs text-ivory/40">Designed with care</p>
        </div>
      </div>
    </footer>
  );
}
