import { gsap, ScrollTrigger, prefersReducedMotion, registerGsapPlugins } from "./register";

export function animatePageOut(el: HTMLElement, onDone: () => void) {
  registerGsapPlugins();
  if (prefersReducedMotion()) {
    onDone();
    return;
  }

  gsap.killTweensOf(el);
  gsap.to(el, {
    opacity: 0,
    y: -10,
    duration: 0.24,
    ease: "power2.inOut",
    overwrite: "auto",
    onComplete: onDone,
  });
}

export function animatePageIn(el: HTMLElement) {
  registerGsapPlugins();
  if (prefersReducedMotion()) {
    gsap.set(el, { opacity: 1, y: 0 });
    return;
  }

  gsap.killTweensOf(el);
  gsap.fromTo(
    el,
    { opacity: 0, y: 16 },
    {
      opacity: 1,
      y: 0,
      duration: 0.48,
      ease: "power2.out",
      overwrite: "auto",
      clearProps: "transform,opacity",
      onComplete: () => {
        ScrollTrigger.refresh();
      },
    }
  );
}

