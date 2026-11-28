import { useEffect, useRef, useState } from "react";
import type { PreviewProps } from "../../data/types";

type WeatherMode = "day" | "night" | "rainbow" | "rain";

export default function JsWeatherSceneSwitcher({ loop = true }: PreviewProps) {
  const [weather, setWeather] = useState<WeatherMode>("day");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const weatherRef = useRef<WeatherMode>("day");

  useEffect(() => {
    weatherRef.current = weather;
  }, [weather]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const pts = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      s: 0.5 + Math.random() * 1.2,
      p: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    const render = (now: number) => {
      const w = c.clientWidth || 860;
      const h = c.clientHeight || 460;
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
      const mode = weatherRef.current;
      const t = loop ? now / 1000 : 0;

      if (mode === "night") {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#0f172a");
        g.addColorStop(1, "#312e81");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      } else if (mode === "rainbow") {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "#eda8b0");
        g.addColorStop(0.5, "#fee4c7");
        g.addColorStop(1, "#fce6e6");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ["#ff6b6b", "#feca57", "#48dbfb", "#ff9ff3"].forEach((col, i) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = 14;
          ctx.beginPath();
          ctx.arc(w * 0.68, h * 0.85, 160 + i * 16, Math.PI, 0);
          ctx.stroke();
        });
      } else if (mode === "rain") {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#475569");
        g.addColorStop(1, "#94a3b8");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      } else {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#8aafca");
        g.addColorStop(1, "#f4f0ed");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(w * 0.78, h * 0.3, 46 + Math.sin(t * 2) * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      pts.forEach((p) => {
        if (mode === "rain") {
          p.y = (p.y + 0.02 * p.s) % 1;
          ctx.strokeStyle = "rgba(255,255,255,0.6)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(p.x * w, p.y * h);
          ctx.lineTo(p.x * w - 3, p.y * h + 14 * p.s);
          ctx.stroke();
        } else if (mode === "night") {
          ctx.fillStyle = `rgba(253,224,71,${0.4 + 0.5 * Math.sin(t * 3 + p.p)})`;
          ctx.beginPath();
          ctx.arc((p.x + Math.sin(t + p.p) * 0.02) * w, (p.y + Math.cos(t + p.p) * 0.02) * h, 3 * p.s, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "rgba(255,255,255,0.45)";
          ctx.beginPath();
          ctx.arc(((p.x + t * 0.01 * p.s) % 1) * w, p.y * 0.45 * h + 24, 12 * p.s, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [loop]);

  return (
    <div className="relative w-full h-[500px] rounded-2xl overflow-hidden border border-black/10 select-none">
      <canvas ref={canvasRef} className="w-full h-full block" />

      <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between pointer-events-none">
        <div className="max-w-sm rounded-2xl bg-[#f4f0ed]/90 backdrop-blur-md p-5 text-[#2b2424] shadow-xl pointer-events-auto">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#eb5c1b]">
            4-Weather Scene Switcher
          </div>
          <h3 className="text-2xl font-black mt-1">Justine Soulié — About World</h3>
          <svg width="160" height="8" viewBox="0 0 311 6" fill="none" className="my-2">
            <path d="M0 1H155.026L144.122 5H311" stroke="#eb5c1b" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <p className="text-xs text-[#6f6363]">Switch atmospheric lighting &amp; particles instantaneously.</p>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {(
              [
                ["day", "☀ Day"],
                ["night", "☾ Night"],
                ["rainbow", "🌈 Rainbow"],
                ["rain", "🌧 Rain"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setWeather(id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  weather === id ? "bg-[#eb5c1b] text-white" : "bg-white text-[#2b2424] hover:bg-black/5"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
