import { useState } from "react";
import type { PreviewProps } from "../../data/types";

const ROLES = [
  { y1: 2024, y2: 2025, name: "AIProxy", role: "Cofounder" },
  { y1: 2023, y2: 2024, name: "Facebook Design Studio", role: "Design architect" },
  { y1: 2017, y2: 2023, name: "Facebook Marketplace", role: "Design lead" },
  { y1: 2014, y2: 2017, name: "Facebook Platform Team", role: "Design lead" },
  { y1: 2012, y2: 2014, name: "Joypad", role: "Cofounder" },
  { y1: 2004, y2: 2012, name: "Freelance & Startups", role: "Design engineer" },
];

export default function ThDraggableExperienceTimeline(_props: PreviewProps) {
  const [cursorYear, setCursorYear] = useState(2025);
  const totalTicks = 45;

  const activeRole = ROLES.find((r) => cursorYear >= r.y1 && cursorYear <= r.y2) ?? ROLES[0];

  return (
    <div className="w-full h-[500px] rounded-2xl bg-[#f5f5f5] text-[#232324] p-6 sm:p-8 flex flex-col justify-between border border-black/10 select-none overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-black/50">
            Interactive Career Ruler
          </span>
          <h3 className="text-xl font-bold tracking-tight">2004 – 2025 Experience Timeline</h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#232324] text-[#e0f27e] font-mono text-xs font-bold">
          {Math.round(cursorYear)} · {activeRole.name}
        </span>
      </div>

      {/* Interactive Tick Ruler */}
      <div
        className="bg-white rounded-2xl border border-black/10 p-5 cursor-ew-resize"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
          setCursorYear(2004 + ratio * 21);
        }}
      >
        <div className="flex items-end justify-between gap-1 h-16">
          {Array.from({ length: totalTicks }).map((_, i) => {
            const tickYear = 2004 + (i / (totalTicks - 1)) * 21;
            const dist = Math.abs(tickYear - cursorYear);
            const focus = Math.max(0, 1 - dist / 3.5);
            const scaleY = 1 + focus * focus * 0.85;
            const isMajor = i % 4 === 0;
            return (
              <div
                key={i}
                className="w-[2px] rounded-full origin-bottom transition-transform duration-150"
                style={{
                  height: isMajor ? 34 : 22,
                  backgroundColor: focus > 0.65 ? "#0084ff" : isMajor ? "rgba(0,0,0,0.6)" : "rgba(0,0,0,0.2)",
                  transform: `scaleY(${scaleY.toFixed(2)})`,
                }}
              />
            );
          })}
        </div>
        <div className="flex justify-between text-[10px] font-mono text-black/45 mt-2">
          <span>2004</span>
          <span>2011</span>
          <span>2017</span>
          <span>2025</span>
        </div>
      </div>

      {/* Role List */}
      <div className="flex flex-col divide-y divide-black/10 text-xs sm:text-sm">
        {ROLES.map((r) => {
          const hit = cursorYear >= r.y1 && cursorYear <= r.y2;
          return (
            <button
              key={r.name}
              onClick={() => setCursorYear((r.y1 + r.y2) / 2)}
              className={`grid grid-cols-3 text-left py-2 px-3 rounded-lg transition-colors cursor-pointer ${
                hit ? "bg-[#e0f27e] font-semibold" : "hover:bg-black/5"
              }`}
            >
              <span className="font-mono text-xs opacity-70">
                {r.y1} – {r.y2 === 2025 ? "Now" : r.y2}
              </span>
              <span>{r.name}</span>
              <span className="text-right opacity-70">{r.role}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
