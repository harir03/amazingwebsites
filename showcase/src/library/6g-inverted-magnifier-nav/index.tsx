import { useEffect, useState } from "react";
import type { PreviewProps } from "../../data/types";

const CLIENTS = ["Balenciaga", "Nike", "Gentle Monster", "Rimowa", "Hyundai Labs", "Chanel"];

export default function SixGInvertedMagnifierNav({ muted = false }: PreviewProps) {
  const [dark, setDark] = useState(false);
  const [clocks, setClocks] = useState({ paris: "--:--:--", seoul: "--:--:--" });
  const [hoveredClient, setHoveredClient] = useState<string | null>(null);
  const [loupePos, setLoupePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const fmt = (tz: string) =>
        new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(now);
      setClocks({ paris: fmt("Europe/Paris"), seoul: fmt("Asia/Seoul") });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const ping = (freq: number) => {
    if (muted) return;
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.setValueAtTime(dark ? freq * 0.72 : freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  };

  return (
    <div
      className={`relative w-full h-[500px] rounded-2xl overflow-hidden p-6 sm:p-8 flex flex-col justify-between transition-colors duration-500 border select-none ${
        dark ? "bg-[#0b0b0c] text-white border-white/15" : "bg-white text-[#0b0b0c] border-black/15"
      }`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setLoupePos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
    >
      {/* Floating Difference Loupe Pill */}
      {hoveredClient && (
        <div
          className="pointer-events-none absolute z-30 w-24 h-24 rounded-full bg-[#ff295e] text-white flex items-center justify-center text-[10px] font-mono font-bold tracking-widest shadow-2xl"
          style={{
            left: loupePos.x,
            top: loupePos.y,
            transform: "translate(-50%, -50%)",
            mixBlendMode: "difference",
          }}
        >
          INSPECT ↗
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-current/15 pb-4 text-xs font-mono">
        <div className="flex items-center gap-5">
          <span>
            PARIS <strong className="text-[#ff295e]">{clocks.paris}</strong>
          </span>
          <span>
            SEOUL <strong className="text-[#ff295e]">{clocks.seoul}</strong>
          </span>
        </div>

        <button
          onClick={() => {
            setDark((d) => !d);
            ping(380);
          }}
          className="px-3.5 py-1.5 rounded-full border border-current/30 font-bold hover:bg-[#ff295e] hover:border-[#ff295e] hover:text-white transition-colors cursor-pointer"
        >
          {dark ? "DIFFERENCE: DARK" : "DIFFERENCE: LIGHT"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto py-4">
        {CLIENTS.map((name, i) => (
          <button
            key={name}
            onPointerEnter={() => {
              setHoveredClient(name);
              ping(500 + i * 45);
            }}
            onPointerLeave={() => setHoveredClient(null)}
            className="text-left px-4 py-3 rounded-xl border border-current/15 hover:bg-[#ff295e] hover:text-white hover:border-[#ff295e] transition-all flex items-center justify-between cursor-pointer"
          >
            <span className="font-bold tracking-wide">{name}</span>
            <span className="text-[10px] font-mono opacity-60">0{i + 1}</span>
          </button>
        ))}
      </div>

      <div className="flex justify-between text-[11px] font-mono opacity-60 border-t border-current/15 pt-3">
        <span>Hover client rows for difference cursor loupe + pitch synth</span>
        <span>Paris 11e · Seoul Seongsu</span>
      </div>
    </div>
  );
}
