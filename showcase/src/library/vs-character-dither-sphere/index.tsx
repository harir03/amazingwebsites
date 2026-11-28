import { useEffect, useRef, useState } from "react";
import type { PreviewProps } from "../../data/types";

const CHARS = " .:-=+*#%@";
const BAYER4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

type Mode = "ascii" | "bayer" | "points";

export default function VsCharacterDitherSphere({ loop = true }: PreviewProps) {
  const [mode, setMode] = useState<Mode>("ascii");
  const [curl, setCurl] = useState(1.0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({ mode: "ascii" as Mode, curl: 1.0, rot: 0, mx: -999, my: -999, inside: false });

  useEffect(() => {
    stateRef.current.mode = mode;
    stateRef.current.curl = curl;
  }, [mode, curl]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const N = 950;
    const g = Math.PI * (3 - Math.sqrt(5));
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = g * i;
      return { ox: Math.cos(t) * r, oy: y, oz: Math.sin(t) * r, vx: 0, vy: 0, dx: 0, dy: 0 };
    });

    let raf = 0;
    const render = (now: number) => {
      const s = stateRef.current;
      const w = c.clientWidth || 860;
      const h = c.clientHeight || 440;
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }

      ctx.fillStyle = "#f3f3f3";
      ctx.fillRect(0, 0, w, h);

      if (loop) s.rot += 0.009;
      const cosY = Math.cos(s.rot);
      const sinY = Math.sin(s.rot);
      const rad = Math.min(w, h) * 0.34;
      const cx = w * 0.5;
      const cy = h * 0.52;
      const t = now / 1000;

      const sorted = pts
        .map((p) => {
          const wave = 1 + 0.07 * Math.sin(p.oy * 7 + t * 2) * Math.cos(p.ox * 5 - t);
          const x = p.ox * wave;
          const y = p.oy * wave;
          const z = p.oz * wave;
          const rx = x * cosY - z * sinY;
          const rz = x * sinY + z * cosY;
          const sx = cx + rx * rad;
          const sy = cy + y * rad;

          if (s.inside) {
            const dx = sx - s.mx;
            const dy = sy - s.my;
            const d = Math.hypot(dx, dy);
            if (d < 110 && d > 0.1) {
              const f = Math.pow(1 - d / 110, 1.6) * 24 * s.curl;
              p.vx += (dx / d) * f * 0.14 - (dy / d) * f * 0.18;
              p.vy += (dy / d) * f * 0.14 + (dx / d) * f * 0.18;
            }
          }
          p.vx = (p.vx - p.dx * 0.12) * 0.84;
          p.vy = (p.vy - p.dy * 0.12) * 0.84;
          p.dx += p.vx;
          p.dy += p.vy;

          const lum = Math.max(0.05, rx * -0.45 + y * -0.45 + rz * 0.78);
          return { x: sx + p.dx, y: sy + p.dy, z: rz, lum };
        })
        .sort((a, b) => a.z - b.z);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = '600 12px "IBM Plex Mono", monospace';

      sorted.forEach((pt) => {
        if (pt.z < -0.5 && s.mode !== "points") return;
        const a = Math.max(0.2, (pt.z + 1) * 0.5);
        if (s.mode === "ascii") {
          const ch = CHARS[Math.min(CHARS.length - 1, Math.floor(pt.lum * (CHARS.length - 1)))];
          ctx.fillStyle = pt.lum > 0.72 ? "#d9532f" : `rgba(40,40,40,${a.toFixed(2)})`;
          ctx.fillText(ch, pt.x, pt.y);
        } else if (s.mode === "bayer") {
          const th = (BAYER4[Math.floor(pt.y / 4) & 3][Math.floor(pt.x / 4) & 3] + 0.5) / 16;
          if (pt.lum > th) {
            ctx.fillStyle = pt.lum > 0.75 ? "#d9532f" : "#282828";
            ctx.fillRect(pt.x - 1.5, pt.y - 1.5, 3, 3);
          }
        } else {
          ctx.fillStyle = pt.lum > 0.72 ? "#d9532f" : `rgba(40,40,40,${a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, Math.max(1.2, pt.lum * 2.8), 0, Math.PI * 2);
          ctx.fill();
        }
      });

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [loop]);

  return (
    <div
      className="relative w-full h-[500px] rounded-2xl overflow-hidden bg-[#f3f3f3] text-[#282828] border border-black/10 select-none"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        stateRef.current.mx = e.clientX - r.left;
        stateRef.current.my = e.clientY - r.top;
        stateRef.current.inside = true;
      }}
      onPointerLeave={() => {
        stateRef.current.inside = false;
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair" />

      <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <span className="px-3 py-1 rounded-full bg-white/85 border border-black/10 text-xs font-mono font-semibold">
          Interactive Character Sphere
        </span>
        <div className="pointer-events-auto flex items-center gap-1.5 text-[11px] font-mono">
          {(
            [
              ["ascii", "Char Glyphs"],
              ["bayer", "Bayer 4×4"],
              ["points", "Curl Cloud"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setMode(id)}
              className={`px-2.5 py-1 rounded-full border cursor-pointer transition-colors ${
                mode === id ? "bg-[#282828] text-[#f3f3f3] border-[#282828]" : "bg-white/80 border-black/15"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono">
        <span className="text-black/60">Hover sphere for curl vortex displacement</span>
        <label className="flex items-center gap-2 bg-white/85 border border-black/10 px-3 py-1 rounded-full">
          <span>Curl</span>
          <input
            type="range"
            min={0.2}
            max={2.4}
            step={0.1}
            value={curl}
            onChange={(e) => setCurl(Number(e.target.value))}
            className="w-20 accent-[#d9532f]"
          />
        </label>
      </div>
    </div>
  );
}
