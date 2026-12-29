import { gsap, ScrollTrigger, prefersReducedMotion, registerGsapPlugins } from "./register";

export function animateSectionReveals(scope: HTMLElement) {
  registerGsapPlugins();
  if (prefersReducedMotion()) return;

  const targets = Array.from(scope.querySelectorAll<HTMLElement>(".gsap-reveal"));
  if (!targets.length) return;

  const foldThreshold = window.innerHeight * 0.94;

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= foldThreshold) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(el, { opacity: 0, y: 18 });
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "power2.out",
          overwrite: "auto",
          clearProps: "transform,opacity",
        });
      },
    });
  });
}
