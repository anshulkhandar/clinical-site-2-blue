import { gsap, prefersReducedMotion } from "./register";

export function animateHeroEntrance(container: HTMLElement) {
  if (prefersReducedMotion()) return;

  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

  const eyebrow = container.querySelector(".gsap-hero-eyebrow");
  const title = container.querySelector(".gsap-hero-title");
  const body = container.querySelector(".gsap-hero-body");
  const ctas = container.querySelector(".gsap-hero-ctas");
  const facts = container.querySelectorAll(".gsap-hero-fact");
  const portrait = container.querySelector(".gsap-hero-portrait");
  const cards = container.querySelectorAll(".gsap-hero-clinic-card");

  if (eyebrow) tl.from(eyebrow, { opacity: 0, y: 14, duration: 0.45, clearProps: "transform,opacity" });
  if (title) tl.from(title, { opacity: 0, y: 20, duration: 0.65, clearProps: "transform,opacity" }, "-=0.25");
  if (body) tl.from(body, { opacity: 0, y: 16, duration: 0.55, clearProps: "transform,opacity" }, "-=0.35");
  if (ctas) tl.from(ctas, { opacity: 0, y: 16, duration: 0.5, clearProps: "transform,opacity" }, "-=0.3");
  if (portrait) {
    tl.from(portrait, { opacity: 0, y: 22, scale: 0.98, duration: 0.75, clearProps: "transform,opacity" }, "-=0.45");
  }
  if (facts.length) {
    tl.from(
      facts,
      { opacity: 0, y: 14, stagger: 0.08, duration: 0.5, clearProps: "transform,opacity" },
      "-=0.4"
    );
  }
  if (cards.length) {
    tl.from(
      cards,
      { opacity: 0, y: 18, stagger: 0.1, duration: 0.55, clearProps: "transform,opacity" },
      "-=0.35"
    );
  }

  return tl;
}

