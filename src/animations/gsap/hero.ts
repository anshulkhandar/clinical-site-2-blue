import { gsap, prefersReducedMotion } from "./register";

export function animateHeroEntrance(container: HTMLElement) {
  if (prefersReducedMotion()) return;

  const tl = gsap.timeline({ defaults: { ease: "power2.out", overwrite: "auto" } });

  const eyebrow = container.querySelector(".gsap-hero-eyebrow");
  const title = container.querySelector(".gsap-hero-title");
  const body = container.querySelector(".gsap-hero-body");
  const ctas = container.querySelector(".gsap-hero-ctas");
  const facts = container.querySelectorAll(".gsap-hero-fact");
  const portrait = container.querySelector(".gsap-hero-portrait");

  if (eyebrow) {
    tl.fromTo(eyebrow, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, clearProps: "transform,opacity" });
  }
  if (title) {
    tl.fromTo(title, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.48, clearProps: "transform,opacity" }, "-=0.2");
  }
  if (body) {
    tl.fromTo(body, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.42, clearProps: "transform,opacity" }, "-=0.28");
  }
  if (ctas) {
    tl.fromTo(ctas, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, clearProps: "transform,opacity" }, "-=0.24");
  }
  if (portrait) {
    tl.fromTo(portrait, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, clearProps: "transform,opacity" }, "-=0.35");
  }
  if (facts.length) {
    tl.fromTo(
      facts,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, stagger: 0.06, duration: 0.38, clearProps: "transform,opacity" },
      "-=0.3"
    );
  }

  return tl;
}
