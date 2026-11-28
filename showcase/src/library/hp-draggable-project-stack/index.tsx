import { useState } from "react";
import type { PreviewProps } from "../../data/types";

const WORKS = [
  { category: "photography - portfolio", title: "Mathijs Hanenkamp", desc: "Working with Hon Tran to bring Mathijs's vision to life.", colors: ["#1E1E1E", "#FFFFFF", "#C0C0C0"] },
  { category: "brand - editorial", title: "Silent Waves", desc: "Calm typography balanced against high-contrast imagery.", colors: ["#0E2A47", "#F3EFE5", "#6FA8DC"] },
  { category: "studio - website", title: "North Arc", desc: "Minimalist studio showcase with sharp pacing.", colors: ["#202020", "#D9D9D9", "#A67C52"] },
  { category: "fashion - lookbook", title: "Noir Capsule", desc: "Interactive editorial built around rhythm and motion.", colors: ["#141414", "#F7F4ED", "#B54434"] },
];

export default function HpDraggableProjectStack(_props: PreviewProps) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);

  const cur = WORKS[active];

  return (
    <div
      className="w-full h-[500px] rounded-2xl bg-[#f6f5f2] text-[#1e1e1e] p-6 sm:p-8 flex flex-col justify-between border border-black/10 select-none overflow-hidden"
      onWheel={(e) => {
        if (e.deltaY > 15) setActive((i) => (i + 1) % WORKS.length);
        else if (e.deltaY < -15) setActive((i) => (i - 1 + WORKS.length) % WORKS.length);
      }}
    >
      <div className="flex items-center justify-between text-xs font-mono border-b border-black/10 pb-3">
        <span className="text-black/55">0{active + 1} / 0{WORKS.length} · MAGAZINE STACK</span>
        <button
          onClick={() => {
            navigator.clipboard?.writeText("hello@huyml.co").catch(() => {});
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
          }}
          className="px-3 py-1 rounded-full border border-black/20 hover:bg-[#1e1e1e] hover:text-white transition-colors cursor-pointer"
        >
          {copied ? "Copied!" : "hello@huyml.co"}
        </button>
      </div>

      {/* 3D Hinged Magazine Pages */}
      <div className="relative flex-1 flex items-center justify-center my-2" style={{ perspective: "1000px" }}>
        {WORKS.map((w, idx) => {
          const diff = idx - active;
          const rotY = diff < 0 ? Math.max(-135, diff * 125) : diff * 8;
          return (
            <div
              key={w.title}
              onClick={() => setActive(idx)}
              className="absolute w-44 h-56 rounded-r-xl border border-black/15 shadow-lg p-4 flex flex-col justify-between cursor-pointer transition-all duration-500"
              style={{
                backgroundColor: w.colors[1],
                color: w.colors[0],
                transformOrigin: "left center",
                transform: `translateX(${45 + diff * 12}px) translateZ(${-Math.abs(diff) * 28}px) rotateY(${rotY}deg)`,
                zIndex: WORKS.length - Math.abs(diff),
              }}
            >
              <div className="w-full h-24 rounded-lg" style={{ backgroundColor: w.colors[0] }}>
                <div className="w-10 h-10 rounded-full m-3" style={{ backgroundColor: w.colors[2] }} />
              </div>
              <div>
                <div className="text-[9px] font-mono uppercase opacity-65">{w.category}</div>
                <div className="font-bold text-base leading-tight">{w.title}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-black/10 pt-3 flex items-end justify-between gap-4">
        <div>
          <div className="text-lg font-bold tracking-tight">{cur.title}</div>
          <div className="text-xs text-black/60">{cur.desc}</div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {cur.colors.map((hex) => (
            <span
              key={hex}
              className="w-5 h-5 rounded-full border border-black/20"
              style={{ backgroundColor: hex }}
              title={hex}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
