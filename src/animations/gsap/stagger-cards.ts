import { gsap, ScrollTrigger, prefersReducedMotion, registerGsapPlugins } from "./register";

export function animateStaggerCards(scope: HTMLElement, selector = ".gsap-stagger-card") {
  registerGsapPlugins();
  if (prefersReducedMotion()) return;

  const allCards = gsap.utils.toArray<HTMLElement>(selector, scope);
  if (!allCards.length) return;

  const foldThreshold = window.innerHeight * 0.94;
  const belowFold: HTMLElement[] = [];

  allCards.forEach((card) => {
    if (card.getBoundingClientRect().top <= foldThreshold) {
      gsap.set(card, { opacity: 1, y: 0 });
    } else {
      gsap.set(card, { opacity: 0, y: 18 });
      belowFold.push(card);
    }
  });

  if (!belowFold.length) return;

  ScrollTrigger.batch(belowFold, {
    start: "top 90%",
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "transform,opacity",
      });
    },
  });
}
