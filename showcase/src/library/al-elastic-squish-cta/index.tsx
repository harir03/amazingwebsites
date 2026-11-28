import { useState } from "react";
import type { PreviewProps } from "../../data/types";

const WORKS = [
  { name: "INHERITED", role: "WebGL Experience" },
  { name: "Melius", role: "Motion Identity" },
  { name: "Blast Explore", role: "Shaders & Physics" },
  { name: "Claynosaurz", role: "Character Playground" },
  { name: "Virgin Galactic", role: "Orbital Experience" },
  { name: "Sprite X Marvel", role: "Comic UI Shader" },
];

export default function AlElasticSquishCta(_props: PreviewProps) {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText("hey@adrienlamy.fr").catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="w-full h-[500px] rounded-2xl bg-white text-[#0e0e0e] p-6 sm:p-8 flex flex-col justify-between border-2 border-[#0e0e0e] select-none overflow-hidden">
      <div className="flex items-center justify-between border-b-2 border-black/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#ff0b36] font-bold">
            SplitText Elastic Squish
          </span>
          <h3 className="text-xl font-extrabold tracking-tight">What Am I Doing — Project Directory</h3>
        </div>

        <button
          onClick={handleCopy}
          className="px-3.5 py-1.5 rounded-full bg-[#0e0e0e] text-white text-xs font-mono font-bold hover:bg-[#ff0b36] transition-colors cursor-pointer"
        >
          {copied ? "Copied!" : "hey@adrienlamy.fr"}
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        {WORKS.map((w, rIdx) => {
          const isHov = hoveredRow === rIdx;
          return (
            <div
              key={w.name}
              onPointerEnter={() => setHoveredRow(rIdx)}
              onPointerLeave={() => setHoveredRow(null)}
              className="flex items-center justify-between py-2.5 border-b border-black/10 cursor-pointer"
            >
              <div className="flex flex-wrap font-extrabold text-2xl tracking-tight">
                {[...w.name].map((ch, cIdx) => (
                  <span
                    key={`${w.name}-${cIdx}`}
                    className="inline-block"
                    style={{
                      color: isHov ? "#ff0b36" : "#0e0e0e",
                      transform: isHov ? "scaleX(0.84) translateX(10px)" : "scaleX(1) translateX(0px)",
                      transition: `transform 460ms cubic-bezier(0.34, 1.56, 0.64, 1) ${cIdx * 16}ms, color 180ms ease`,
                    }}
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                ))}
              </div>
              <span className="text-xs font-mono text-black/50">{w.role}</span>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between text-[11px] font-mono text-black/55">
        <span>Hover any row for staggered horizontal elastic squish</span>
        <span>06 Featured Works</span>
      </div>
    </div>
  );
}
