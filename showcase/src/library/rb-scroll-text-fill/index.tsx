import { useState } from "react";
import type { PreviewProps } from "../../data/types";

const BIO_WORDS =
  "I'm Rahul Bhosale. A designer who cares less about how things look and more about whether they work — Disney+ Hotstar (300M+ users), Polygon (400M+ wallets), Ola Electric , Housing.com.".split(
    " "
  );

const PILLS: Record<string, { bg: string; fg: string }> = {
  "Disney+": { bg: "#1523E8", fg: "#fff" },
  Hotstar: { bg: "#1523E8", fg: "#fff" },
  Polygon: { bg: "#8247E5", fg: "#fff" },
  Ola: { bg: "#0A0A0A", fg: "#fff" },
  Electric: { bg: "#0A0A0A", fg: "#fff" },
  "Housing.com.": { bg: "#FFD400", fg: "#000" },
};

export default function RbScrollTextFill(_props: PreviewProps) {
  const [progress, setProgress] = useState(0.48);
  const [tldr, setTldr] = useState(false);

  const activeIdx = Math.min(BIO_WORDS.length - 1, Math.floor(progress * BIO_WORDS.length));

  return (
    <div
      className="w-full h-[500px] rounded-2xl bg-[#f7f7f7] text-[#0a0a0a] p-6 sm:p-8 flex flex-col justify-between border border-[#d4d4d4] select-none overflow-hidden"
      onWheel={(e) => {
        setProgress((p) => Math.max(0.05, Math.min(1, p + e.deltaY * 0.0015)));
      }}
    >
      <div className="flex items-center justify-between border-b border-black/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-black/50">
            Scroll Text Fill
          </span>
          <h3 className="text-lg font-bold tracking-tight">Focal Word Tracker + Brand Highlights</h3>
        </div>

        <div className="flex items-center gap-1.5 bg-black/5 p-1 rounded-full text-[11px] font-mono">
          <button
            onClick={() => setTldr(false)}
            className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
              !tldr ? "bg-[#0a0a0a] text-white" : "text-black/60"
            }`}
          >
            All Ears
          </button>
          <button
            onClick={() => setTldr(true)}
            className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
              tldr ? "bg-[#f97316] text-white" : "text-black/60"
            }`}
          >
            TL;DR Drop
          </button>
        </div>
      </div>

      <div className="my-auto py-4 text-xl sm:text-2xl font-medium leading-relaxed tracking-tight flex flex-wrap gap-y-1.5">
        {BIO_WORDS.map((w, idx) => {
          const isLit = idx < activeIdx;
          const isActive = idx === activeIdx;
          const hl = PILLS[w];
          const isDropped = tldr && idx > 8 && idx < 18;
          return (
            <span
              key={`${w}-${idx}`}
              className="inline-block px-1.5 py-0.5 rounded-full transition-all duration-200"
              style={{
                opacity: isDropped ? 0.12 : isLit || isActive ? 1 : 0.2,
                transform: isDropped
                  ? `translateY(${(idx % 3) * 14 + 22}px) rotate(${idx % 2 ? 12 : -10}deg)`
                  : isActive
                  ? "scale(1.05)"
                  : "scale(1)",
                backgroundColor: isActive ? "#0a0a0a" : isLit && hl ? hl.bg : "transparent",
                color: isActive ? "#fff" : isLit && hl ? hl.fg : "#0a0a0a",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-3">
        <label className="flex items-center gap-3 text-xs font-mono text-black/65">
          <span>Scroll Fill</span>
          <input
            type="range"
            min={0.04}
            max={1}
            step={0.02}
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
            className="w-40 accent-[#8247E5]"
          />
          <span>{Math.round(progress * 100)}%</span>
        </label>
        <span className="text-[11px] font-mono text-black/50">Use mousewheel or slider</span>
      </div>
    </div>
  );
}
