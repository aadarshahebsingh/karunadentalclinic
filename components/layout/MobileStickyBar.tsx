"use client";

import { motion, AnimatePresence } from "framer-motion";

import { useAppointment } from "@/components/appointment/AppointmentProvider";
import { Button } from "@/components/ui/button";
import { useScrollPast } from "@/hooks/useScrollPast";
import { useLanguage } from "@/components/shared/LanguageProvider";

export function MobileStickyBar() {
  const isPastHero = useScrollPast("#hero", 0);
  const { openAppointment } = useAppointment();
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {isPastHero && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-beige bg-ivory/95 p-3 backdrop-blur-md sm:hidden"
        >
          <Button
            className="w-full"
            size="lg"
            onClick={(e) => openAppointment(undefined, e.currentTarget)}
          >
            {t("sticky.book", "Book Appointment")}
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
