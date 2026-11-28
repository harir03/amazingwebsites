import { useEffect, useState } from "react";
import type { PreviewProps } from "../../data/types";

const NOTES = [261.63, 311.13, 349.23, 392.0, 466.16, 523.25, 622.25, 698.46];
const COLORS = ["#f97316", "#2563eb", "#a855f7", "#ef4444", "#eab308", "#ec4899", "#10b981", "#0ea5e9"];
const GREETINGS = ["Hello,", "नमस्ते,", "Bonjour,", "こんにちは,", "Hola,", "Ciao,", "안녕하세요,"];

export default function RbAudioPetalFlower({ muted = false }: PreviewProps) {
  const [litPetal, setLitPetal] = useState<number | null>(null);
  const [greetIdx, setGreetIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setGreetIdx((g) => (g + 1) % GREETINGS.length), 2400);
    return () => clearInterval(id);
  }, []);

  const playPetal = (idx: number) => {
    setLitPetal(idx);
    setTimeout(() => setLitPetal((cur) => (cur === idx ? null : cur)), 420);
    if (muted) return;
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(NOTES[idx], ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 8) playPetal(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [muted]);

  return (
    <div className="w-full h-[500px] rounded-2xl bg-[#f7f7f7] text-[#0a0a0a] p-6 sm:p-8 flex flex-col justify-between border border-[#d4d4d4] select-none">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-black/50">
            C4 Pentatonic Audio Flower
          </span>
          <div className="text-2xl font-bold tracking-tight mt-0.5">{GREETINGS[greetIdx]}</div>
        </div>
        <span className="px-3 py-1 rounded-full bg-black text-white text-[11px] font-mono">Press keys 1–8</span>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <svg viewBox="-140 -140 280 280" className="w-64 h-64 overflow-visible">
          <circle cx={0} cy={0} r={116} fill="none" stroke="rgba(0,0,0,0.08)" strokeDasharray="4 4" />
          <circle cx={0} cy={0} r={22} fill="#0a0a0a" />
          {NOTES.map((_, i) => {
            const a = (i * Math.PI) / 4;
            const cx = Math.cos(a) * 68;
            const cy = Math.sin(a) * 68;
            const active = litPetal === i;
            return (
              <g
                key={i}
                onPointerDown={() => playPetal(i)}
                className="cursor-pointer transition-transform duration-300"
                style={{ transform: active ? "scale(1.1)" : "scale(1)", transformOrigin: `${cx}px ${cy}px` }}
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={32}
                  fill={active ? COLORS[i] : "#ffffff"}
                  stroke="#0a0a0a"
                  strokeWidth={2}
                />
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  className="text-xs font-mono font-bold"
                  fill={active ? "#ffffff" : "#0a0a0a"}
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex justify-between text-[11px] font-mono text-black/55">
        <span>Touch any petal or press 1–8 for C4 pentatonic chimes</span>
        <span>Multi-script morph · 7 locales</span>
      </div>
    </div>
  );
}
