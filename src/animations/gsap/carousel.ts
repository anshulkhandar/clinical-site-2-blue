import { gsap, prefersReducedMotion } from "./register";

export function animateCarouselSlide(el: HTMLElement, direction: 1 | -1) {
  if (prefersReducedMotion()) return;
  gsap.fromTo(
    el,
    { opacity: 0.35, x: direction * 22 },
    { opacity: 1, x: 0, duration: 0.42, ease: "power2.out", clearProps: "transform,opacity" }
  );
}

