"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "@/animations/gsap/register";
import { initializeStringTune } from "./initialize";

export function StringTuneProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const resetToTop = () => {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      if (!window.location.hash) {
        window.scrollTo(0, 0);
      }
    };

    resetToTop();
    window.addEventListener("beforeunload", resetToTop);
    return () => window.removeEventListener("beforeunload", resetToTop);
  }, []);

  useEffect(() => {
    const tune = initializeStringTune();
    const timer = window.setTimeout(() => {
      tune?.onResize(true);
      ScrollTrigger.refresh();
    }, 150);

    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(() => {
        tune?.onResize(true);
        ScrollTrigger.refresh();
      });
    }

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}
