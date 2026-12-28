import { gsap, ScrollTrigger, prefersReducedMotion, registerGsapPlugins } from "./register";

export function animateStaggerCards(scope: HTMLElement, selector = ".gsap-stagger-card") {
  registerGsapPlugins();
  if (prefersReducedMotion()) return;

  const cards = gsap.utils.toArray<HTMLElement>(selector, scope);
  if (!cards.length) return;

  ScrollTrigger.batch(cards, {
    start: "top 84%",
    once: true,
    onEnter: (batch) => {
      gsap.from(batch, {
        opacity: 0,
        y: 20,
        duration: 0.65,
        stagger: 0.09,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    },
  });
}

