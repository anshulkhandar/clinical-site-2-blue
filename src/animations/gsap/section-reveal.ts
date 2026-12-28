import { gsap, prefersReducedMotion, registerGsapPlugins } from "./register";

export function animateSectionReveals(scope: HTMLElement) {
  registerGsapPlugins();
  if (prefersReducedMotion()) return;

  const targets = scope.querySelectorAll<HTMLElement>(".gsap-reveal");
  if (!targets.length) return;

  targets.forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 22,
      duration: 0.7,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: el,
        start: "top 82%",
        once: true,
      },
    });
  });
}

