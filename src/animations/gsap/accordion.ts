import { gsap, prefersReducedMotion } from "./register";

export function animateAccordionContent(el: HTMLElement, isOpen: boolean) {
  if (prefersReducedMotion()) {
    el.style.height = isOpen ? "auto" : "0px";
    el.style.opacity = isOpen ? "1" : "0";
    return;
  }

  if (isOpen) {
    gsap.fromTo(
      el,
      { height: 0, opacity: 0 },
      {
        height: "auto",
        opacity: 1,
        duration: 0.32,
        ease: "power2.out",
        clearProps: "height",
      }
    );
  } else {
    gsap.to(el, {
      height: 0,
      opacity: 0,
      duration: 0.24,
      ease: "power2.inOut",
    });
  }
}

