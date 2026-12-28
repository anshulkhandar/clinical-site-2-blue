"use client";

import { useRef, type ReactNode } from "react";
import { gsap, registerGsapPlugins, useGSAP } from "@/animations/gsap/register";
import { animateSectionReveals } from "@/animations/gsap/section-reveal";
import { animateStaggerCards } from "@/animations/gsap/stagger-cards";

export function ScrollRevealScope({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const el = scopeRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        animateSectionReveals(el);
        animateStaggerCards(el);
      });

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}

