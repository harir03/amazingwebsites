import { useEffect, useRef, useState } from "react";
import type { PreviewProps } from "../../data/types";

export default function HpInteractiveHeadReveal({ loop = true }: PreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [inverted, setInverted] = useState(false);
  const invertRef = useRef(false);
  const ptrRef = useRef({ tx: 0.5, ty: 0.45, sx: 0.5, sy: 0.45, inside: false });

  useEffect(() => {
    invertRef.current = inverted;
  }, [inverted]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const maskBuf = document.createElement("canvas");
    let raf = 0;

    const drawBust = (bCtx: CanvasRenderingContext2D, cx: number, cy: number, sc: number, wire: boolean, t: number) => {
      const p = ptrRef.current;
      const tiltX = (p.sx - 0.5) * 34;
      const tiltY = (p.sy - 0.5) * 24;

      bCtx.save();
      bCtx.translate(cx, cy);
      bCtx.scale(sc, sc);
      bCtx.beginPath();
      bCtx.moveTo(-42, 76);
      bCtx.lineTo(-92, 175);
      bCtx.lineTo(92, 175);
      bCtx.lineTo(42, 76);
      bCtx.closePath();
      if (wire) {
        bCtx.strokeStyle = "#60a5fa";
        bCtx.lineWidth = 1.5;
        bCtx.stroke();
      } else {
        bCtx.fillStyle = "#26262a";
        bCtx.fill();
      }

      bCtx.save();
      bCtx.translate(tiltX * 0.45, tiltY * 0.45);
      bCtx.beginPath();
      bCtx.ellipse(0, -10, 68, 88, 0, 0, Math.PI * 2);
      if (wire) {
        bCtx.strokeStyle = "#ff6b4a";
        bCtx.lineWidth = 2;
        bCtx.stroke();
        for (let r = -52; r <= 52; r += 22) {
          bCtx.beginPath();
          bCtx.ellipse(0, -10 + r, Math.max(10, Math.sqrt(Math.max(0, 88 * 88 - r * r)) * 0.76), 10, 0, 0, Math.PI * 2);
          bCtx.strokeStyle = `rgba(111,168,220,${0.4 + 0.3 * Math.sin(t * 2 + r)})`;
          bCtx.lineWidth = 1.2;
          bCtx.stroke();
        }
        bCtx.fillStyle = "#facc15";
        bCtx.fillRect(-38 + tiltX * 0.25, -22 + tiltY * 0.2, 76, 5);
      } else {
        const g = bCtx.createLinearGradient(-64, -90, 64, 80);
        g.addColorStop(0, "#e5e5e5");
        g.addColorStop(0.6, "#8a8a8e");
        g.addColorStop(1, "#262629");
        bCtx.fillStyle = g;
        bCtx.fill();
      }
      bCtx.restore();
      bCtx.restore();
    };

    const render = (now: number) => {
      const w = c.clientWidth || 860;
      const h = c.clientHeight || 460;
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
        maskBuf.width = w;
        maskBuf.height = h;
      }

      const p = ptrRef.current;
      const t = loop ? now / 1000 : 0;
      const targetX = p.inside ? p.tx : 0.5 + Math.cos(t * 0.8) * 0.14;
      const targetY = p.inside ? p.ty : 0.44 + Math.sin(t) * 0.08;
      p.sx += (targetX - p.sx) * 0.14;
      p.sy += (targetY - p.sy) * 0.14;

      ctx.fillStyle = invertRef.current ? "#0b0e14" : "#18181b";
      ctx.fillRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.52;
      const sc = Math.min(w, h) / 380;
      drawBust(ctx, cx, cy, sc, invertRef.current, t);

      const mCtx = maskBuf.getContext("2d")!;
      mCtx.clearRect(0, 0, w, h);
      mCtx.fillStyle = invertRef.current ? "#18181b" : "#090b10";
      mCtx.fillRect(0, 0, w, h);
      drawBust(mCtx, cx, cy, sc, !invertRef.current, t);

      ctx.save();
      ctx.beginPath();
      ctx.arc(p.sx * w, p.sy * h, 96 + Math.sin(t * 3) * 5, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(maskBuf, 0, 0);
      ctx.strokeStyle = "rgba(255,255,255,0.4)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [loop]);

  return (
    <div
      className="relative w-full h-[500px] rounded-2xl overflow-hidden bg-[#18181b] text-white border border-white/10 select-none"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        ptrRef.current.tx = (e.clientX - r.left) / r.width;
        ptrRef.current.ty = (e.clientY - r.top) / r.height;
        ptrRef.current.inside = true;
      }}
      onPointerLeave={() => {
        ptrRef.current.inside = false;
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair" />

      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/65">
          Interactive Head Reveal
        </span>
        <button
          onClick={() => setInverted((v) => !v)}
          className="pointer-events-auto px-3 py-1 rounded-full border border-white/25 bg-white/10 text-xs font-mono hover:bg-white hover:text-black transition-colors cursor-pointer"
        >
          Invert Silhouette
        </button>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end pointer-events-none">
        <div>
          <div className="text-lg font-serif italic">Huy Phan · Creative Direction</div>
          <div className="text-[11px] font-mono text-white/55">Move pointer to sweep contour wireframe reveal</div>
        </div>
      </div>
    </div>
  );
}
