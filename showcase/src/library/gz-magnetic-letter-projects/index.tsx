import { useEffect, useRef, useState } from "react";
import type { PreviewProps } from "../../data/types";

interface ProjectEntry {
  title: string;
  year: string;
  role: string;
  image: string;
}

const PROJECTS: ProjectEntry[] = [
  {
    title: "Memories of Ghibli",
    year: "2026",
    role: "WebGL Landscape · Direction",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Mirage",
    year: "2025",
    role: "Custom Shaders · Motion",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Pulse Festival",
    year: "2025",
    role: "Kinetic Identity · Audio",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Ornate",
    year: "2024",
    role: "3D Luxury Flagship",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600&auto=format&fit=crop",
  },
];

interface GlyphState {
  dy: number;
  vy: number;
  weight: number;
}

export default function GzMagneticLetterProjects(_props: PreviewProps) {
  const [hoveredChar, setHoveredChar] = useState<{ p: number; c: number } | null>(null);
  const glyphRefs = useRef<(HTMLSpanElement | null)[][]>(PROJECTS.map(() => []));
  const physicsRef = useRef<GlyphState[][]>(
    PROJECTS.map((p) =>
      [...p.title].map((_, idx) => ({
        dy: 0,
        vy: 0,
        weight: 0.7 + ((idx * 17) % 10) * 0.06,
      }))
    )
  );

  const injectImpulse = (strength = 6) => {
    physicsRef.current.forEach((row) =>
      row.forEach((cell) => {
        cell.vy += (Math.random() - 0.55) * strength * cell.weight;
      })
    );
  };

  useEffect(() => {
    let raf = 0;
    const step = () => {
      physicsRef.current.forEach((row, pIdx) => {
        row.forEach((g, cIdx) => {
          // Damped spring integration matching Matter.js constraint restitution
          const springForce = -0.14 * g.dy;
          g.vy = (g.vy + springForce) * 0.84;
          g.dy += g.vy;
          const el = glyphRefs.current[pIdx]?.[cIdx];
          if (el) {
            el.style.translate = `0px ${Math.max(-22, Math.min(22, g.dy)).toFixed(2)}px`;
          }
        });
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="w-full h-[500px] rounded-2xl bg-[#f5e7df] text-[#1f1d1d] p-6 sm:p-8 flex flex-col justify-between overflow-hidden select-none border border-black/10"
      onWheel={() => injectImpulse(4.5)}
    >
      <div className="flex items-center justify-between border-b border-black/15 pb-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-black/55">Spring Letter Physics</div>
          <h3 className="text-lg font-bold tracking-tight">Hover Letters to Spread &amp; Reveal Preview</h3>
        </div>
        <button
          onClick={() => injectImpulse(9)}
          className="px-3.5 py-1.5 rounded-full bg-[#1f1d1d] text-[#f5e7df] text-xs font-semibold hover:bg-[#ff6b4a] transition-colors cursor-pointer"
        >
          Scroll Impulse ✦
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        {PROJECTS.map((proj, pIdx) => (
          <div
            key={proj.title}
            className="border-b border-black/10 py-3.5 flex items-center justify-between gap-4"
          >
            <div className="flex flex-wrap items-baseline">
              {[...proj.title].map((ch, cIdx) => {
                const isSpace = ch === " ";
                const isRowHovered = hoveredChar?.p === pIdx;
                const isSelf = isRowHovered && hoveredChar.c === cIdx;
                const diff = isRowHovered ? cIdx - hoveredChar.c : 0;
                const spreadX =
                  isRowHovered && !isSelf ? Math.sign(diff) * Math.max(0, 18 - Math.abs(diff) * 4) : 0;

                return (
                  <span
                    key={`${proj.title}-${cIdx}`}
                    ref={(el) => {
                      glyphRefs.current[pIdx][cIdx] = el;
                    }}
                    onPointerEnter={() => !isSpace && setHoveredChar({ p: pIdx, c: cIdx })}
                    onPointerLeave={() => setHoveredChar(null)}
                    className={`relative inline-flex items-center justify-center font-bold text-2xl sm:text-4xl tracking-tight leading-none cursor-pointer transition-transform duration-300 ${
                      isSpace ? "w-2.5" : ""
                    } ${isSelf ? "text-[#ff6b4a] z-30" : ""}`}
                    style={{
                      transform: isSelf
                        ? "translateY(-8px) scale(1.12)"
                        : `translateX(${spreadX}px)`,
                      transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                    }}
                  >
                    {isSpace ? "" : ch}
                    {!isSpace && isSelf && (
                      <span className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-24 h-28 rounded-xl overflow-hidden shadow-2xl border-2 border-[#f5e7df] rotate-6 z-40">
                        <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" />
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
            <div className="text-right text-[11px] shrink-0 text-black/60 hidden sm:block">
              <strong className="block text-[#1f1d1d]">{proj.year}</strong>
              {proj.role}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] text-black/55">
        <span>Mousewheel or Impulse button excites vertical spring anchors</span>
        <span>4 projects · Per-letter hitboxes</span>
      </div>
    </div>
  );
}
