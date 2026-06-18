"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import { translations } from "@/lib/translations";

type Language = "en" | "hi";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string, defaultVal?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Read persisted language on mount
    const savedLang = localStorage.getItem("karuna-lang") as Language;
    if (savedLang === "en" || savedLang === "hi") {
      setLangState(savedLang);
    } else {
      // Try to detect browser language
      const browserLang = navigator.language.split("-")[0];
      if (browserLang === "hi") {
        setLangState("hi");
      }
    }
    setIsMounted(true);
  }, []);

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("karuna-lang", newLang);
    // Dynamically update standard HTML lang attribute
    document.documentElement.lang = newLang;
  }, []);

  useEffect(() => {
    if (isMounted) {
      document.documentElement.lang = lang;
    }
  }, [lang, isMounted]);

  const t = useCallback(
    (key: string, defaultVal?: string): string => {
      const keys = key.split(".");
      
      // 1. Try active language translation
      let current: any = translations[lang];
      let foundActive = true;
      
      for (const k of keys) {
        if (current && typeof current === "object" && k in current) {
          current = current[k];
        } else {
          foundActive = false;
          break;
        }
      }

      if (foundActive && (typeof current === "string" || typeof current === "number")) {
        return String(current);
      }

      // 2. Fall back to English translation
      let fallback: any = translations["en"];
      let foundFallback = true;

      for (const k of keys) {
        if (fallback && typeof fallback === "object" && k in fallback) {
          fallback = fallback[k];
        } else {
          foundFallback = false;
          break;
        }
      }

      if (foundFallback && (typeof fallback === "string" || typeof fallback === "number")) {
        return String(fallback);
      }

      // 3. Fall back to provided default value or key name
      return defaultVal ?? key;
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
    }),
    [lang, setLang, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
