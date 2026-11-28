import { useEffect, useRef, useState } from "react";
import type { PreviewProps } from "../../data/types";

const CARDS = [
  { title: "Hermès", tag: "Illustration", color: "#eb5c1b" },
  { title: "extra", tag: "Print + WebGL", color: "#8aafca" },
  { title: "typography", tag: "Display Type", color: "#d97757" },
  { title: "Ponpon Mania", tag: "Character", color: "#f28482" },
  { title: "House of Frog", tag: "Walking Rig", color: "#6b9080" },
];

export default function JsCurvedPaperCarousel({ loop = true }: PreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [bump, setBump] = useState(1);
  const [activeIdx, setActiveIdx] = useState(0);
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const bumpRef = useRef(1);

  useEffect(() => {
    bumpRef.current = bump;
  }, [bump]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const render = (now: number) => {
      const w = canvas.clientWidth || 860;
      const h = canvas.clientHeight || 420;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.fillStyle = "#f4f0ed";
      ctx.fillRect(0, 0, w, h);

      currentRef.current += (targetRef.current - currentRef.current) * 0.1;
      const cur = currentRef.current;
      const t = loop ? now / 1000 : 0;

      // Project cards along parabolic X/Z arc matching shader parabola(ndc.x)
      const count = CARDS.length;
      const spacing = 210;
      const span = count * spacing;

      CARDS.map((card, i) => {
        let rel = (i - cur) * spacing;
        rel = ((rel + span / 2) % span + span) % span - span / 2;
        const ndcX = Math.max(-1, Math.min(1, rel / (w * 0.48)));
        const u = ndcX * 0.5 + 0.5;
        const parabolaZ = 4 * u * (1 - u) * bumpRef.current * 0.42;
        return { card, i, rel, parabolaZ };
      })
        .sort((a, b) => a.parabolaZ - b.parabolaZ)
        .forEach(({ card, rel, parabolaZ }) => {
          const scale = 0.78 + parabolaZ;
          const cw = 186 * scale;
          const ch = 248 * scale;
          const x = w * 0.5 + rel;
          const y = h * 0.5 + Math.sin(t + rel * 0.01) * 4;
          const bend = (1 - Math.abs(rel) / 360) * 14 * bumpRef.current;

          ctx.save();
          ctx.translate(x, y);
          ctx.beginPath();
          ctx.moveTo(-cw / 2, -ch / 2);
          ctx.quadraticCurveTo(0, -ch / 2 - Math.max(0, bend), cw / 2, -ch / 2);
          ctx.lineTo(cw / 2, ch / 2);
          ctx.quadraticCurveTo(0, ch / 2 + Math.max(0, bend), -cw / 2, ch / 2);
          ctx.closePath();

          ctx.fillStyle = card.color;
          ctx.shadowColor = "rgba(43,36,36,0.16)";
          ctx.shadowBlur = 24 * scale;
          ctx.fill();

          ctx.fillStyle = "#f4f0ed";
          ctx.beginPath();
          ctx.arc(0, -18 * scale, 52 * scale, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#fff";
          ctx.font = `700 ${Math.round(16 * scale)}px sans-serif`;
          ctx.textAlign = "center";
          ctx.fillText(card.title, 0, ch * 0.34);
          ctx.font = `500 ${Math.round(10 * scale)}px sans-serif`;
          ctx.fillStyle = "rgba(255,255,255,0.82)";
          ctx.fillText(card.tag.toUpperCase(), 0, ch * 0.42);
          ctx.restore();
        });

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [loop]);

  return (
    <div
      className="relative w-full h-[500px] rounded-2xl overflow-hidden bg-[#f4f0ed] text-[#2b2424] border border-black/10 select-none flex flex-col justify-between"
      onWheel={(e) => {
        targetRef.current += e.deltaY * 0.004;
        setActiveIdx((Math.round(targetRef.current) % CARDS.length + CARDS.length) % CARDS.length);
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />

      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
        <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur text-xs font-semibold text-[#8c8080]">
          Parabolic Paper Carousel
        </span>
        <label className="pointer-events-auto flex items-center gap-2 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-[11px] font-semibold">
          <span>Parabola Bump</span>
          <input
            type="range"
            min={0}
            max={1.6}
            step={0.1}
            value={bump}
            onChange={(e) => setBump(Number(e.target.value))}
            className="w-20 accent-[#eb5c1b]"
          />
        </label>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-center gap-1.5">
        {CARDS.map((c, idx) => (
          <button
            key={c.title}
            onClick={() => {
              targetRef.current = idx;
              setActiveIdx(idx);
            }}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              idx === activeIdx ? "bg-[#2b2424] text-[#f4f0ed]" : "bg-white/75 text-[#8c8080] hover:text-[#2b2424]"
            }`}
          >
            {c.title}
          </button>
        ))}
      </div>
    </div>
  );
}
