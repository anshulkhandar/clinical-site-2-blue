import { ScrollTrigger } from "./register";

export function cleanupAllScrollTriggers() {
  if (typeof window === "undefined") return;
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

