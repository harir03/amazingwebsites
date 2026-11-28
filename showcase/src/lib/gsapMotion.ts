import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Attaches magnetic pull + elastic release to pill buttons matching data-gsap="magnetic". */
function bindMagneticElements(root: HTMLElement): () => void {
  const els = [...root.querySelectorAll<HTMLElement>('[data-gsap="magnetic"]')];
  const cleanups: (() => void)[] = [];

  for (const el of els) {
    const qx = gsap.quickTo(el, "x", { duration: 0.42, ease: "power3.out" });
    const qy = gsap.quickTo(el, "y", { duration: 0.42, ease: "power3.out" });
    const resetX = gsap.quickTo(el, "x", { duration: 0.65, ease: "elastic.out(1, 0.45)" });
    const resetY = gsap.quickTo(el, "y", { duration: 0.65, ease: "elastic.out(1, 0.45)" });

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      qx(dx * 0.18);
      qy(dy * 0.22);
    };
    const onLeave = () => {
      resetX(0);
      resetY(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    cleanups.push(() => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    });
  }

  return () => cleanups.forEach((fn) => fn());
}

/** Drives cursor-tracking radial spotlight & subtle 3D inner tilt without colliding with outer layout transforms. */
export function useCardSpotlight(cardRef: RefObject<HTMLElement | null>, innerRef?: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) return;

    const tiltEl = innerRef?.current;
    const rx = tiltEl ? gsap.quickTo(tiltEl, "rotationX", { duration: 0.35, ease: "power3.out" }) : null;
    const ry = tiltEl ? gsap.quickTo(tiltEl, "rotationY", { duration: 0.35, ease: "power3.out" }) : null;
    if (tiltEl) gsap.set(tiltEl, { transformPerspective: 900, transformStyle: "preserve-3d" });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / Math.max(1, r.width);
      const py = (e.clientY - r.top) / Math.max(1, r.height);
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      card.style.setProperty("--spot-o", "1");
      rx?.((0.5 - py) * 4.5);
      ry?.((px - 0.5) * 4.5);
    };

    const onLeave = () => {
      card.style.setProperty("--spot-o", "0");
      rx?.(0);
      ry?.(0);
    };

    card.addEventListener("pointermove", onMove, { passive: true });
    card.addEventListener("pointerleave", onLeave);
    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    };
  }, [cardRef, innerRef]);
}

/** Orchestrates HomePage hero entrance, scroll progress bar, ScrollTrigger reveals, counters, and ambient bento motion. */
export function useHomeGsap(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const unbindMagnetic = bindMagneticElements(root);
    const ctx = gsap.context(() => {
      // 1. Scrubbed top reading progress hairline
      const bar = root.querySelector<HTMLElement>('[data-gsap="scroll-bar"]');
      if (bar) {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.2,
            },
          },
        );
      }

      // 2. Hero staggered entrance timeline (above the fold)
      const heroTl = gsap.timeline({ defaults: { ease: "expo.out", clearProps: "transform" } });
      const lines = root.querySelectorAll('[data-gsap="hero-line"]');
      if (lines.length) {
        heroTl.fromTo(lines, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.1 });
      }
      heroTl
        .fromTo('[data-gsap="hero-sub"]', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.55")
        .fromTo('[data-gsap="hero-cta"]', { y: 18, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.65, stagger: 0.08 }, "-=0.5")
        .fromTo('[data-gsap="hero-bar"]', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.4")
        .fromTo('[data-gsap="hero-partner"]', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.04 }, "-=0.35");

      // 3. Scroll-triggered section headings & containers
      gsap.utils.toArray<HTMLElement>('[data-gsap="section"]').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: section, start: "top 92%", once: true },
          },
        );
      });

      // 4. Staggered card grids (Archetypes, Bento panels, Testimonials, Badges, FAQ)
      gsap.utils.toArray<HTMLElement>('[data-gsap="stagger-group"]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-gsap="stagger-item"]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 24, scale: 0.985, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: group, start: "top 92%", once: true },
          },
        );
      });

      // 5. Animated numeric count-up in V7MetricsGrid
      gsap.utils.toArray<HTMLElement>('[data-gsap="count"]').forEach((el) => {
        const raw = el.getAttribute("data-count") ?? el.textContent ?? "0";
        const suffix = el.getAttribute("data-suffix") ?? "";
        const target = parseInt(raw.replace(/[^0-9]/g, ""), 10);
        if (!Number.isFinite(target)) return;
        const counter = { v: 0 };
        gsap.fromTo(
          el,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
              onEnter: () => {
                gsap.to(counter, {
                  v: target,
                  duration: 1.15,
                  ease: "power2.out",
                  onUpdate: () => {
                    el.textContent = `${Math.round(counter.v)}${suffix}`;
                  },
                });
              },
            },
          },
        );
      });

      // 6. Floating orbital satellites inside V7WorkflowBento Knowledge Graph
      const nodes = root.querySelectorAll<HTMLElement>('[data-gsap="bento-node"]');
      if (nodes.length) {
        gsap.to(nodes, {
          y: (i) => (i % 2 === 0 ? -5 : 5),
          x: (i) => (i < 2 ? 3 : -3),
          duration: 2.4,
          stagger: { each: 0.3, from: "start" },
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // 7. Central hub gentle scale pulse
      const hub = root.querySelector<HTMLElement>('[data-gsap="bento-hub"]');
      if (hub) {
        gsap.to(hub, {
          scale: 1.07,
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // 8. Footer monogram + CTA entrance
      const footerCta = root.querySelector<HTMLElement>('[data-gsap="footer-cta"]');
      if (footerCta) {
        gsap.fromTo(
          footerCta,
          { y: 30, scale: 0.985, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "expo.out",
            clearProps: "transform",
            scrollTrigger: { trigger: footerCta, start: "top 92%", once: true },
          },
        );
      }
    }, root);

    return () => {
      unbindMagnetic();
      ctx.revert();
    };
  }, [rootRef]);
}

/** Crisp entrance + scroll reveal for detail pages (SitePage, CurvesPage). */
export function usePageGsap(rootRef: RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll('[data-gsap="page-in"]'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: "expo.out", clearProps: "transform" },
      );

      gsap.utils.toArray<HTMLElement>('[data-gsap="stagger-group"]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-gsap="stagger-item"]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: group, start: "top 92%", once: true },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, [rootRef, key]);
}

export function refreshScrollTriggers() {
  if (typeof window !== "undefined") {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }
}
