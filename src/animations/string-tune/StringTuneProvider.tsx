"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { initializeStringTune } from "./initialize";

export function StringTuneProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const tune = initializeStringTune();
    const timer = window.setTimeout(() => {
      tune?.onResize(true);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}

