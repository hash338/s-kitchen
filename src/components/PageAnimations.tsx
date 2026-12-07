import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Animates titles, cards and forms across every page, on load and while scrolling.
export function PageAnimations() {
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const seen = new WeakSet<Element>();

    const run = () => {
      const els = gsap.utils
        .toArray<HTMLElement>("main h1, main h2, main article, main form, main li, main table")
        .filter((el) => !seen.has(el) && !el.closest("[data-anim]"));
      if (!els.length) return;
      els.forEach((el) => seen.add(el));
      gsap.set(els, { opacity: 0, y: 24 });
      ScrollTrigger.batch(els, {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, ease: "power3.out", overwrite: true }),
      });
      ScrollTrigger.refresh();
    };

    run();
    const main = document.querySelector("main");
    const obs = new MutationObserver(() => requestAnimationFrame(run));
    if (main) obs.observe(main, { childList: true, subtree: true });
    return () => {
      obs.disconnect();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [path]);

  return null;
}
