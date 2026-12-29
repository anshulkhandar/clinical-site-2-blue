"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { animatePageIn, animatePageOut } from "@/animations/gsap/page-transition";
import { gsap, prefersReducedMotion } from "@/animations/gsap/register";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const firstMountRef = useRef(true);
  const navigatingRef = useRef(false);

  // Animate new route entrance after pathname updates
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    navigatingRef.current = false;

    if (firstMountRef.current) {
      firstMountRef.current = false;
      return;
    }

    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    animatePageIn(el);
  }, [pathname]);

  // Intercept internal link clicks to play smooth GSAP exit before routing
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const hrefAttr = anchor.getAttribute("href");
      if (
        !hrefAttr ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        hrefAttr.startsWith("mailto:") ||
        hrefAttr.startsWith("tel:") ||
        hrefAttr.startsWith("http")
      ) {
        return;
      }

      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin) return;

      const currentFull = `${window.location.pathname}${window.location.search}`;
      const nextFull = `${url.pathname}${url.search}`;

      // Same page & same query: smooth-scroll to hash or top
      if (nextFull === currentFull) {
        if (url.hash) {
          const hashEl = document.querySelector(url.hash);
          if (hashEl) {
            e.preventDefault();
            const top = hashEl.getBoundingClientRect().top + window.scrollY - 76;
            window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion() ? "auto" : "smooth" });
          }
        }
        return;
      }

      // Cross-page internal navigation
      e.preventDefault();
      if (navigatingRef.current) return;
      navigatingRef.current = true;

      const el = wrapperRef.current;
      const destination = `${url.pathname}${url.search}${url.hash}`;

      if (!el || prefersReducedMotion()) {
        router.push(destination);
        return;
      }

      // Safety fallback in case navigation is interrupted
      const safetyTimer = window.setTimeout(() => {
        if (wrapperRef.current) gsap.set(wrapperRef.current, { opacity: 1, y: 0 });
        navigatingRef.current = false;
      }, 900);

      animatePageOut(el, () => {
        window.clearTimeout(safetyTimer);
        router.push(destination);
      });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [router]);

  return (
    <div ref={wrapperRef} className="min-h-full">
      {children}
    </div>
  );
}

