"use client";

import { motion } from "framer-motion";

import { useLanguage } from "@/components/shared/LanguageProvider";
import { useAppointment } from "@/components/appointment/AppointmentProvider";
import { AppointmentForm } from "@/components/appointment/AppointmentForm";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function AppointmentModal() {
  const { isOpen, closeAppointment } = useAppointment();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const { t } = useLanguage();

  const handleOpenChange = (open: boolean) => {
    if (!open) closeAppointment();
  };

  const title = t("modal.title", "Book an Appointment");
  const description = t(
    "modal.description",
    "Fill in your details and we'll connect you on WhatsApp to confirm your slot."
  );

  if (isDesktop) {
    return (
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <DialogHeader>
              <DialogTitle>{title}</DialogTitle>
              <DialogDescription>{description}</DialogDescription>
            </DialogHeader>
            <div className="mt-4">
              <AppointmentForm />
            </div>
          </motion.div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={isOpen} onOpenChange={handleOpenChange}>
      <DrawerContent>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <DrawerHeader>
            <DrawerTitle>{title}</DrawerTitle>
            <DrawerDescription>{description}</DrawerDescription>
          </DrawerHeader>
          <AppointmentForm />
        </motion.div>
      </DrawerContent>
    </Drawer>
  );
}
