import { useEffect, useRef, useState } from "react";
import type { PreviewProps } from "../../data/types";

const WORKS = [
  { title: "BALENCIAGA", cat: "3D FLAGSHIP", color: "#ff295e" },
  { title: "GENTLE MONSTER", cat: "SPATIAL RETAIL", color: "#9b7cff" },
  { title: "RIMOWA ARCHIVE", cat: "WEBGL SHADER", color: "#00c8ff" },
  { title: "CHANEL CRYSTAL", cat: "LOOKBOOK 3D", color: "#f6c177" },
  { title: "HYUNDAI LABS", cat: "TELEMETRY", color: "#34d399" },
  { title: "NIKE PULSE", cat: "LAUNCH REEL", color: "#ff6b4a" },
  { title: "SEOUL BIENNALE", cat: "IDENTITY", color: "#ec4899" },
  { title: "SONY SPHERE", cat: "SPATIAL AUDIO", color: "#60a5fa" },
];

export default function SixGOrbitGallery({ loop = true }: PreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [dark, setDark] = useState(false);
  const [helix, setHelix] = useState(true);
  const [bend, setBend] = useState(0.45);
  const [activeTitle, setActiveTitle] = useState("DRAG OR WHEEL TO ORBIT");

  const stateRef = useRef({ angle: 0, vel: 0.25, bend: 0.45, helix: true, dark: false, dragging: false, lastX: 0 });
  useEffect(() => {
    stateRef.current.bend = bend;
    stateRef.current.helix = helix;
    stateRef.current.dark = dark;
  }, [bend, helix, dark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const render = () => {
      const s = stateRef.current;
      const w = canvas.clientWidth || 800;
      const h = canvas.clientHeight || 480;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.fillStyle = s.dark ? "#070708" : "#ffffff";
      ctx.fillRect(0, 0, w, h);

      if (loop) {
        s.vel *= 0.94;
        s.angle += 0.008 + s.vel * 0.03;
      }

      // Helical Wireframe Cage Rings
      ctx.strokeStyle = s.dark ? "rgba(255,41,94,0.22)" : "rgba(0,0,0,0.08)";
      ctx.lineWidth = 1;
      for (let r = -2; r <= 2; r++) {
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.5 + r * 54, w * 0.34, 48, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Compute 3D orbital cards with parabolic curve factor & painter's Z sort
      const rx = w * 0.31;
      const rz = 220;
      const items = WORKS.map((item, i) => {
        const a = (i / WORKS.length) * Math.PI * 2 + s.angle;
        const x = Math.sin(a) * rx;
        const z = Math.cos(a) * rz;
        const y = s.helix ? Math.sin(a * 1.4) * 58 : 0;
        return { item, i, a, x, y, z };
      }).sort((a, b) => a.z - b.z);

      const front = items[items.length - 1];
      if (front) setActiveTitle(`${front.item.title} · ${front.item.cat}`);

      items.forEach(({ item, a, x, y, z }) => {
        const persp = 560 / (560 - z);
        const sx = w * 0.5 + x * persp;
        const sy = h * 0.5 + y * persp;
        const cardW = 104 * persp * Math.max(0.22, Math.abs(Math.cos(a)) * 0.85 + 0.15);
        const cardH = 136 * persp;
        const curveSag = s.bend * 16 * persp;

        ctx.save();
        ctx.translate(sx, sy);

        // Draw parabolic-bent card silhouette
        ctx.beginPath();
        ctx.moveTo(-cardW / 2, -cardH / 2);
        ctx.quadraticCurveTo(0, -cardH / 2 + curveSag, cardW / 2, -cardH / 2);
        ctx.lineTo(cardW / 2, cardH / 2);
        ctx.quadraticCurveTo(0, cardH / 2 - curveSag, -cardW / 2, cardH / 2);
        ctx.closePath();

        const g = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
        g.addColorStop(0, "#141418");
        g.addColorStop(1, item.color);
        ctx.fillStyle = g;
        ctx.globalAlpha = Math.max(0.28, (z + rz) / (2 * rz) * 0.85 + 0.15);
        ctx.fill();
        ctx.strokeStyle = "#ff295e";
        ctx.lineWidth = z > 120 ? 1.5 : 0.6;
        ctx.stroke();

        if (cardW > 46) {
          ctx.fillStyle = "#ffffff";
          ctx.font = `700 ${Math.round(10 * persp)}px monospace`;
          ctx.textAlign = "center";
          ctx.fillText(item.title, 0, cardH * 0.25);
        }
        ctx.restore();
      });

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [loop]);

  return (
    <div
      className={`relative w-full h-[500px] rounded-2xl overflow-hidden select-none border ${
        dark ? "bg-[#070708] text-white border-white/15" : "bg-white text-[#0b0b0c] border-black/15"
      }`}
      onWheel={(e) => {
        stateRef.current.vel += e.deltaY * 0.012;
      }}
      onPointerDown={(e) => {
        stateRef.current.dragging = true;
        stateRef.current.lastX = e.clientX;
      }}
      onPointerMove={(e) => {
        if (!stateRef.current.dragging) return;
        const dx = e.clientX - stateRef.current.lastX;
        stateRef.current.lastX = e.clientX;
        stateRef.current.vel -= dx * 0.04;
      }}
      onPointerUp={() => {
        stateRef.current.dragging = false;
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing" />

      <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2">
          <span className="font-black tracking-wider text-sm">6G STUDIO</span>
          <span className="px-2 py-0.5 rounded bg-[#ff295e] text-white text-[10px] font-mono">ORBIT</span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 text-[11px] font-mono">
          <button
            onClick={() => setHelix((v) => !v)}
            className="px-2.5 py-1 rounded-full border border-current/30 hover:bg-[#ff295e] hover:border-[#ff295e] hover:text-white cursor-pointer"
          >
            {helix ? "HELIX" : "RING"}
          </button>
          <button
            onClick={() => setDark((d) => !d)}
            className="px-2.5 py-1 rounded-full border border-current/30 hover:bg-[#ff295e] hover:border-[#ff295e] hover:text-white cursor-pointer"
          >
            {dark ? "LIGHT" : "DARK"}
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 pointer-events-none">
        <div className="text-xs font-mono tracking-wider font-bold">{activeTitle}</div>
        <label className="pointer-events-auto flex items-center gap-2 text-[10px] font-mono bg-black/10 dark:bg-white/10 px-3 py-1 rounded-full">
          <span>BEND</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={bend}
            onChange={(e) => setBend(Number(e.target.value))}
            className="w-20 accent-[#ff295e]"
          />
        </label>
      </div>
    </div>
  );
}
