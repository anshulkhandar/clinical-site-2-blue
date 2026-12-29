import { gsap, ScrollTrigger, prefersReducedMotion } from "./register";

export function animateAccordionContent(el: HTMLElement, isOpen: boolean) {
  gsap.killTweensOf(el);

  if (prefersReducedMotion()) {
    el.style.height = isOpen ? "auto" : "0px";
    el.style.opacity = isOpen ? "1" : "0";
    return;
  }

  if (isOpen) {
    gsap.to(el, {
      height: "auto",
      opacity: 1,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
      onComplete: () => ScrollTrigger.refresh(),
    });
  } else {
    gsap.to(el, {
      height: 0,
      opacity: 0,
      duration: 0.22,
      ease: "power2.inOut",
      overwrite: "auto",
      onComplete: () => ScrollTrigger.refresh(),
    });
  }
}
