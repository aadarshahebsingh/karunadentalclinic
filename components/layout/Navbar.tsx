"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useAppointment } from "@/components/appointment/AppointmentProvider";
import { useLanguage } from "@/components/shared/LanguageProvider";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openAppointment } = useAppointment();
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { href: "#home", label: t("nav.home", "Home") },
    { href: "#about", label: t("nav.about", "About") },
    { href: "#services", label: t("nav.services", "Services") },
    { href: "#gallery", label: t("nav.gallery", "Gallery") },
    { href: "#testimonials", label: t("nav.testimonials", "Testimonials") },
    { href: "#faq", label: t("nav.faq", "FAQ") },
    { href: "#contact", label: t("nav.contact", "Contact") },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-cream/95 shadow-soft backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="#home" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20">
              <span className="font-display text-lg font-semibold text-gold">K</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-display text-lg font-medium leading-tight text-charcoal">
                {siteConfig.name}
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm text-charcoal transition-colors hover:bg-beige/60 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Language Switcher Capsule */}
            <div className="flex items-center gap-0.5 rounded-full border border-beige bg-ivory/60 p-1 shadow-soft backdrop-blur-sm">
              <button
                onClick={() => setLang("en")}
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wider transition-all",
                  lang === "en"
                    ? "bg-gold text-ivory shadow-soft"
                    : "text-charcoal/80 hover:bg-beige/40"
                )}
              >
                EN
              </button>
              <button
                onClick={() => setLang("hi")}
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wider transition-all",
                  lang === "hi"
                    ? "bg-gold text-ivory shadow-soft"
                    : "text-charcoal/80 hover:bg-beige/40"
                )}
              >
                हिंदी
              </button>
            </div>

            <Button
              onClick={(e) => openAppointment(undefined, e.currentTarget)}
              className="hidden sm:inline-flex"
            >
              {t("nav.bookBtn", "Book Appointment")}
            </Button>
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-full p-2 text-charcoal hover:bg-beige/60 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-charcoal/30 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="fixed inset-y-0 right-0 z-[70] w-80 bg-ivory shadow-soft-md lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-beige p-4">
                <span className="font-display text-lg font-medium text-charcoal">
                  {t("nav.menu", "Menu")}
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full p-2 hover:bg-beige/60"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-col gap-1 p-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-charcoal transition-colors hover:bg-beige/60"
                  >
                    {link.label}
                  </Link>
                ))}
                
                {/* Mobile Language Switcher */}
                <div className="mt-4 flex items-center justify-between px-4 py-2 rounded-xl bg-beige/30">
                  <span className="text-sm font-medium text-charcoal/80">Language / भाषा</span>
                  <div className="flex items-center gap-0.5 rounded-full border border-beige bg-ivory p-0.5 shadow-soft">
                    <button
                      onClick={() => setLang("en")}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-semibold transition-all",
                        lang === "en"
                          ? "bg-gold text-ivory"
                          : "text-charcoal"
                      )}
                    >
                      EN
                    </button>
                    <button
                      onClick={() => setLang("hi")}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-semibold transition-all",
                        lang === "hi"
                          ? "bg-gold text-ivory"
                          : "text-charcoal"
                      )}
                    >
                      हिंदी
                    </button>
                  </div>
                </div>

                <Button
                  className="mt-4 w-full"
                  onClick={(e) => {
                    setMobileOpen(false);
                    openAppointment(undefined, e.currentTarget);
                  }}
                >
                  {t("nav.bookBtn", "Book Appointment")}
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
