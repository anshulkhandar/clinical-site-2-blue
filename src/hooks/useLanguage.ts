"use client";

import { useCallback, useEffect, useState } from "react";
import type { SupportedLanguage } from "@/types/clinic";

const STORAGE_KEY = "clinic-rate-language";

export function useLanguage(initial: SupportedLanguage = "en") {
  const [language, setLanguageState] = useState<SupportedLanguage>(initial);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as SupportedLanguage | null;
      if (saved === "en" || saved === "mr" || saved === "hi") {
        setLanguageState(saved);
      }
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const setLanguage = useCallback((lang: SupportedLanguage) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage restrictions
    }
  }, []);

  return { language, setLanguage };
}

