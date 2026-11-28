import { useEffect, useRef, useState } from "react";
import type { PreviewProps } from "../../data/types";

const DISKS = [
  { name: "Marketplace", date: "2017–2022", color: "#0084ff", desc: "Lead design systems & mobile commerce flows." },
  { name: "AIProxy", date: "2024–Present", color: "#10b981", desc: "API key vault protecting iOS inference apps." },
  { name: "Golf Goals", date: "2025", color: "#84cc16", desc: "Vision-powered native iOS shot tracer." },
  { name: "Letterfall", date: "2022", color: "#f97316", desc: "Word puzzle physics combining Scrabble + Tetris." },
];

export default function ThRetroMacCrt({ loop = true }: PreviewProps) {
  const [diskIdx, setDiskIdx] = useState(0);
  const [wireframe, setWireframe] = useState(false);
  const [glitch, setGlitch] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({ diskIdx: 0, wireframe: false, glitch: true, mx: 0, my: 0, ripple: 1 });

  useEffect(() => {
    stateRef.current.diskIdx = diskIdx;
    stateRef.current.wireframe = wireframe;
    stateRef.current.glitch = glitch;
  }, [diskIdx, wireframe, glitch]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const render = (now: number) => {
      const s = stateRef.current;
      const w = c.clientWidth || 860;
      const h = c.clientHeight || 440;
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }

      const t = loop ? now / 1000 : 0;
      s.ripple = Math.max(0, s.ripple * 0.92);
      const disk = DISKS[s.diskIdx];

      ctx.fillStyle = "#f5f5f5";
      ctx.fillRect(0, 0, w, h);

      // Soft Floor Shadow
      const g = ctx.createRadialGradient(w * 0.5, h * 0.78, 10, w * 0.5, h * 0.78, 220);
      g.addColorStop(0, "rgba(0,0,0,0.14)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, h * 0.62, w, h * 0.35);

      const cx = w * 0.5 + s.mx * 16;
      const cy = h * 0.46 + s.my * 10;

      // Retro Espresso Mug (left)
      ctx.save();
      ctx.translate(cx - 180, cy + 88);
      ctx.fillStyle = s.wireframe ? "transparent" : "#ebe6dc";
      ctx.strokeStyle = "#232324";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-22, -26, 44, 52, 6);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(22, 0, 11, -1.3, 1.3);
      ctx.stroke();
      ctx.restore();

      // Macintosh Chassis
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = s.wireframe ? "transparent" : "#e5ddd0";
      ctx.strokeStyle = "#232324";
      ctx.lineWidth = s.wireframe ? 1.5 : 2.5;
      ctx.beginPath();
      ctx.roundRect(-115, -135, 230, 270, 14);
      ctx.fill();
      ctx.stroke();

      // CRT Bezel & Glowing Screen Shader Simulation
      ctx.fillStyle = "#232324";
      ctx.beginPath();
      ctx.roundRect(-92, -112, 184, 138, 10);
      ctx.fill();

      // CRT Display Inside
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(-84, -104, 168, 122, 6);
      ctx.clip();
      ctx.fillStyle = "#0e1116";
      ctx.fillRect(-84, -104, 168, 122);

      // Glitch RGB chromatic offset strip
      const glitchOffset = s.glitch && t % 3.5 < 0.28 ? Math.sin(t * 90) * 5 : 0;
      ctx.fillStyle = disk.color + "33";
      ctx.fillRect(-74 + glitchOffset, -90, 148, 94);
      ctx.strokeStyle = disk.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(-74 + glitchOffset, -90, 148, 94);

      ctx.fillStyle = "#ffffff";
      ctx.font = "700 15px sans-serif";
      ctx.fillText(disk.name, -64 + glitchOffset, -56);
      ctx.fillStyle = "#e0f27e";
      ctx.font = "600 10px monospace";
      ctx.fillText(disk.date, -64, -38);
      ctx.fillStyle = "rgba(255,255,255,0.72)";
      ctx.font = "400 10px sans-serif";
      ctx.fillText(disk.desc.slice(0, 28), -64, -18);

      // Animated Horizontal Scanlines
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      const scanShift = (t * 28) % 6;
      for (let sy = -104 + scanShift; sy < 18; sy += 6) {
        ctx.fillRect(-84, sy, 168, 1.5);
      }

      // Fresnel glass highlight + click ripple
      if (s.ripple > 0.02) {
        ctx.strokeStyle = `rgba(224,242,126,${s.ripple})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, -43, (1 - s.ripple) * 95, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Floppy Slot & Lime Badge
      ctx.fillStyle = "#232324";
      ctx.fillRect(18, 66, 72, 8);
      ctx.fillStyle = disk.color;
      ctx.fillRect(-84, 62, 16, 16);
      ctx.restore();

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [loop]);

  return (
    <div
      className="relative w-full h-[500px] rounded-2xl overflow-hidden bg-[#f5f5f5] text-[#232324] border border-black/10 select-none"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        stateRef.current.mx = ((e.clientX - r.left) / r.width) * 2 - 1;
        stateRef.current.my = ((e.clientY - r.top) / r.height) * 2 - 1;
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />

      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
        <span className="px-3 py-1 rounded-full bg-white/85 border border-black/10 text-xs font-mono font-semibold">
          Retro Computer Showcase
        </span>
        <div className="pointer-events-auto flex items-center gap-1.5 text-[11px] font-mono">
          <button
            onClick={() => setWireframe((w) => !w)}
            className={`px-2.5 py-1 rounded-full border cursor-pointer ${
              wireframe ? "bg-[#232324] text-[#e0f27e] border-[#232324]" : "bg-white/85 border-black/10"
            }`}
          >
            WIREFRAME
          </button>
          <button
            onClick={() => setGlitch((g) => !g)}
            className={`px-2.5 py-1 rounded-full border cursor-pointer ${
              glitch ? "bg-[#e0f27e] text-[#111] border-[#232324]/20" : "bg-white/85 border-black/10"
            }`}
          >
            CRT GLITCH
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 bg-white/90 border border-black/10 px-2 py-1.5 rounded-full shadow-lg">
        {DISKS.map((d, i) => (
          <button
            key={d.name}
            onClick={() => {
              setDiskIdx(i);
              stateRef.current.ripple = 1;
            }}
            className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
              i === diskIdx ? "bg-[#232324] text-[#e0f27e]" : "text-[#232324] hover:bg-[#e0f27e]/60"
            }`}
          >
            {d.name}
          </button>
        ))}
      </div>
    </div>
  );
}
