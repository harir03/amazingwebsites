import { useState } from "react";
import type { PreviewProps } from "../../data/types";

const FRONTEND = [
  { name: "JavaScript", tag: "ES2025", color: "#f7df1e", glyph: "JS" },
  { name: "Three.js", tag: "WebGL", color: "#ffffff", glyph: "3D" },
  { name: "GLSL", tag: "Shaders", color: "#9b7cff", glyph: "fx" },
  { name: "GSAP", tag: "Timeline", color: "#88ce02", glyph: "GS" },
  { name: "Vue 3", tag: "Framework", color: "#42b883", glyph: "V" },
  { name: "React", tag: "UI System", color: "#61dafb", glyph: "R" },
  { name: "Webflow", tag: "Systems", color: "#146ef5", glyph: "W" },
  { name: "Shopify", tag: "Commerce", color: "#95bf47", glyph: "S" },
];

const ART_DIRECTION = [
  { name: "Figma", tag: "Interface", color: "#ff7262", glyph: "Fg" },
  { name: "Photoshop", tag: "Imaging", color: "#31a8ff", glyph: "Ps" },
  { name: "Illustrator", tag: "Vector", color: "#ff9a00", glyph: "Ai" },
  { name: "InDesign", tag: "Editorial", color: "#ff3366", glyph: "Id" },
  { name: "After Effects", tag: "Motion", color: "#cf96fd", glyph: "Ae" },
  { name: "CapCut", tag: "Rhythm", color: "#ffffff", glyph: "Cc" },
  { name: "Lightroom", tag: "Grade", color: "#31a8ff", glyph: "Lr" },
];

export default function GzRadialToolkitWheel(_props: PreviewProps) {
  const [flipped, setFlipped] = useState(false);
  const [rotationOffset, setRotationOffset] = useState(0);
  const [pulseCenter, setPulseCenter] = useState<number | null>(null);

  const activeList = flipped ? ART_DIRECTION : FRONTEND;

  const triggerRipple = (idx: number) => {
    setPulseCenter(idx);
    setTimeout(() => setPulseCenter(null), 500);
  };

  return (
    <div className="w-full h-[500px] rounded-2xl bg-[#1f1d1d] text-[#f5e7df] p-6 flex flex-col justify-between relative overflow-hidden select-none border border-white/10">
      <div className="flex flex-wrap items-center justify-between gap-3 z-20">
        <div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#f6c177]">
            {flipped ? "Art Direction Deck" : "Front-End Engineering Deck"}
          </div>
          <h3 className="text-xl font-bold tracking-tight">3D Flip Radial Toolkit Wheel</h3>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="range"
            min={-60}
            max={60}
            value={rotationOffset}
            onChange={(e) => setRotationOffset(Number(e.target.value))}
            aria-label="Rotate wheel arc"
            className="w-24 accent-[#f6c177]"
          />
          <button
            onClick={() => setFlipped((f) => !f)}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#f5e7df] text-[#1f1d1d] hover:bg-[#f6c177] transition-colors cursor-pointer"
          >
            Flip Deck 180°
          </button>
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div className="relative flex-1 flex items-center justify-center" style={{ perspective: "1200px" }}>
        <div
          className="relative w-full h-full flex items-center justify-center transition-transform duration-700"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${flipped ? 180 : 0}deg)`,
          }}
        >
          {/* Active Render for smooth backface-aware flip */}
          <div
            className="relative w-full h-full flex items-center justify-center"
            style={{ transform: flipped ? "rotateY(180deg)" : "none" }}
          >
            {activeList.map((card, i) => {
              const norm = (i - (activeList.length - 1) / 2) / activeList.length;
              const angle = norm * Math.PI * 1.08 + (rotationOffset * Math.PI) / 180;
              const radius = 235;
              const x = Math.sin(angle) * radius;
              const y = -Math.cos(angle) * 95 + 65;
              const deg = (angle * 180) / Math.PI * 0.5;
              const dist = pulseCenter !== null ? Math.abs(pulseCenter - i) : 99;
              const bounceScale = dist === 0 ? 1.15 : dist === 1 ? 1.07 : dist === 2 ? 1.03 : 1;

              return (
                <button
                  key={`${flipped ? "art" : "fe"}-${card.name}`}
                  onClick={() => triggerRipple(i)}
                  className="absolute w-24 h-28 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md flex flex-col items-center justify-center gap-1.5 shadow-xl hover:border-[#f6c177] cursor-pointer"
                  style={{
                    transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${deg.toFixed(1)}deg) scale(${bounceScale})`,
                    transition: `transform 480ms cubic-bezier(0.34, 1.56, 0.64, 1) ${dist < 3 ? dist * 45 : 0}ms, border-color 200ms ease`,
                  }}
                >
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs border"
                    style={{ backgroundColor: `${card.color}22`, borderColor: `${card.color}55`, color: card.color }}
                  >
                    {card.glyph}
                  </span>
                  <span className="text-[11px] font-semibold leading-tight">{card.name}</span>
                  <span className="text-[9px] uppercase tracking-wider opacity-55">{card.tag}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] opacity-60 z-20">
        <span>Click any card for neighbor bounce ripple</span>
        <span>{activeList.length} tools in arc</span>
      </div>
    </div>
  );
}
