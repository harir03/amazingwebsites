import { useState } from "react";
import type { PreviewProps } from "../../data/types";

const CASES = [
  { title: "KINETIC CORE 01", tag: "GPGPU · WebGL", shade: "#282828" },
  { title: "SYNTHESIS LAB", tag: "3D Bevel UI", shade: "#d9532f" },
  { title: "MODULAR AUDIO", tag: "Worker Canvas", shade: "#64635d" },
];

export default function VsBayerCurtainReveal(_props: PreviewProps) {
  const [volume, setVolume] = useState(true);
  const [tilt, setTilt] = useState<{ idx: number; rx: number; ry: number } | null>(null);

  return (
    <div className="w-full h-[500px] rounded-2xl bg-[#f3f3f3] text-[#282828] p-6 sm:p-8 flex flex-col justify-between border border-black/10 select-none overflow-hidden">
      <div className="flex items-center justify-between border-b border-black/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#d9532f] font-semibold">
            3D Volume Bevel Grid
          </span>
          <h3 className="text-xl font-extrabold tracking-tight">Flat vs 3D Beveled Case Cards</h3>
        </div>

        <div className="flex gap-1.5 font-mono text-[11px]">
          <button
            onClick={() => setVolume(true)}
            className={`px-3 py-1 rounded-full border cursor-pointer ${
              volume ? "bg-[#282828] text-white border-[#282828]" : "bg-white border-black/15"
            }`}
          >
            Volume 3D
          </button>
          <button
            onClick={() => setVolume(false)}
            className={`px-3 py-1 rounded-full border cursor-pointer ${
              !volume ? "bg-[#282828] text-white border-[#282828]" : "bg-white border-black/15"
            }`}
          >
            Flat 2D
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-auto" style={{ perspective: "1000px" }}>
        {CASES.map((c, idx) => {
          const isT = tilt?.idx === idx && volume;
          return (
            <div
              key={c.title}
              onPointerMove={(e) => {
                if (!volume) return;
                const r = e.currentTarget.getBoundingClientRect();
                setTilt({
                  idx,
                  rx: ((e.clientY - r.top) / r.height - 0.5) * -16,
                  ry: ((e.clientX - r.left) / r.width - 0.5) * 16,
                });
              }}
              onPointerLeave={() => setTilt(null)}
              className="rounded-2xl bg-white border border-black/10 p-4 cursor-pointer transition-all duration-300"
              style={{
                boxShadow: volume ? "0 18px 36px rgba(40,40,40,0.1), inset 0 -4px 0 rgba(40,40,40,0.08)" : "none",
                transform: isT ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(14px)` : "none",
              }}
            >
              <div
                className="h-32 rounded-xl mb-3 flex items-center justify-center font-mono text-xs text-white/90"
                style={{ backgroundColor: c.shade }}
              >
                0{idx + 1}
              </div>
              <div className="text-[10px] font-mono text-black/50">{c.tag}</div>
              <div className="font-bold text-sm mt-0.5">{c.title}</div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between text-[11px] font-mono text-black/55">
        <span>Switch Volume 3D / Flat 2D and tilt cards with pointer</span>
        <span>Viki Studio Archive</span>
      </div>
    </div>
  );
}
