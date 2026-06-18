"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface AppointmentContextValue {
  isOpen: boolean;
  prefillService: string | undefined;
  openAppointment: (
    service?: string,
    trigger?: HTMLElement | null
  ) => void;
  closeAppointment: () => void;
}

const AppointmentContext = createContext<AppointmentContextValue | null>(null);

export function AppointmentProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefillService, setPrefillService] = useState<string | undefined>();
  const triggerRef = useRef<HTMLElement | null>(null);

  const openAppointment = useCallback(
    (service?: string, trigger?: HTMLElement | null) => {
      triggerRef.current = trigger ?? null;
      setPrefillService(service);
      setIsOpen(true);
    },
    []
  );

  const closeAppointment = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => {
      triggerRef.current?.focus();
      triggerRef.current = null;
    }, 100);
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      prefillService,
      openAppointment,
      closeAppointment,
    }),
    [isOpen, prefillService, openAppointment, closeAppointment]
  );

  return (
    <AppointmentContext.Provider value={value}>
      {children}
    </AppointmentContext.Provider>
  );
}

export function useAppointment() {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error("useAppointment must be used within AppointmentProvider");
  }
  return context;
}
