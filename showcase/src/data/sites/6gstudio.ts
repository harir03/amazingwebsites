import { defineComponent } from "../define";
import type { WebsiteEntry } from "../types";

const site = { title: "6G Studio", theme: "difference-orbit-studio" as const };

const DISPLAY = "'Orbitron', 'Space Grotesk', sans-serif";
const SANS = "'Space Grotesk', sans-serif";
const MONO = "'JetBrains Mono', monospace";
const ORIGINAL = ["Eurostile", "Inter"];

const COLORS = {
  white: "#ffffff",
  black: "#070708",
  pink: "#ff295e",
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const sixGStudio: WebsiteEntry = {
  id: "6gstudio",
  title: site.title,
  theme: site.theme,
  themeDisplayName: "Difference 3D Orbit & Studio Telemetry",
  originalUrl: "https://6g-studio.com/",
  localDevUrl: "http://localhost:3014/",
  repoPath: "portfolio/6gstudio",
  description:
    "Paris and Seoul creative tech studio featuring a WebGL helical 3D orbit gallery with bi-axial parabolic card bending, difference-blended dark inversion, live dual city clocks, Web Audio sound synthesis, and neon pink Clients drawer.",
  tagline: "3D helical orbit gallery with custom parabolic shaders, live Paris/Seoul clocks, and Web Audio feedback.",
  previewThumbnail: "live:6g-orbit-gallery",
  techStack: ["Three.js", "WebGL GLSL", "Web Audio API", "Vanilla TS", "Vite"],
  palette: ["#ffffff", "#070708", "#ff295e"],
  components: [
    defineComponent(site, {
      id: "6g-orbit-gallery",
      name: "3D Parabolic Helical Orbit Gallery",
      category: "card-grid",
      summary:
        "Interactive orbital gallery arranging portfolio tiles in a spinning 3D helix/ring with adjustable parabolic card bend and wireframe guide.",
      tags: ["3d orbit", "6g studio", "drag", "gallery", "helix", "parabolic shader", "wheel"],
      motionSpecs: {
        engine: "Three.js",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.22, 1, 0.36, 1)",
        duration: "Momentum damped angular velocity",
        triggers: "loop",
        notes: "Scroll wheel and pointer drag inject angular momentum into the orbit around the studio centerpiece.",
        parameters: {
          "Bend Range": "0.0 - 1.0",
          "Modes": "Helix | Flat Ring",
        },
      },
      designTokens: {
        fontFamilies: [DISPLAY, SANS, MONO],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["clinical white", "difference obsidian", "neon pink #ff295e"],
      },
      prompt: {
        structure: ["Full-bleed 3D orbit canvas with top layout/theme toggles and bottom bend slider."],
        fonts: [DISPLAY, MONO],
        colors: "#ffffff light mode, #070708 dark mode, #ff295e accent",
        entrance: "Continuous ambient orbital rotation.",
        interaction: "Drag horizontally or scroll wheel to whip the helix; switch between Helix and Flat Ring or invert Dark mode.",
        polish: ["Painter-sorted depth alpha", "Parabolic edge curvature"],
        accessibility: ["Keyboard accessible mode switches"],
      },
    }),
    defineComponent(site, {
      id: "6g-inverted-magnifier-nav",
      name: "Inverted Difference Chrome & Dual Studio Clocks",
      category: "navbar",
      summary:
        "Live Paris (FR) and Seoul (SK) real-time studio clocks paired with a mix-blend-difference hover loupe and Web Audio pitch-shifting synthesizer.",
      tags: ["clocks", "difference", "loupe", "navigation", "studio", "web audio"],
      motionSpecs: {
        engine: "Web Audio",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.22, 1, 0.36, 1)",
        duration: "Instant theme inversion + 0.14s tone",
        triggers: "hover",
        notes: "Hovering client commissions triggers pitch-mapped oscillator notes that transpose downward in dark mode.",
        parameters: {
          "Timezones": "Europe/Paris | Asia/Seoul",
          "Blend": "mix-blend-mode: difference",
        },
      },
      designTokens: {
        fontFamilies: [MONO, SANS],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["hairline cells", "difference pill cursor"],
      },
      prompt: {
        structure: ["Header with dual live clocks and theme toggle above a 2-column client index."],
        fonts: [MONO, SANS],
        colors: "#ffffff / #0b0b0c / #ff295e",
        entrance: "Ticking live digital clocks.",
        interaction: "Hover rows to move the floating difference pill and play Web Audio tones.",
        polish: ["Dark-mode frequency shift", "Real Intl timezone ticks"],
        accessibility: ["Respects Showcase muted toggle"],
      },
    }),
  ],
};
