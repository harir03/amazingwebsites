import { defineComponent } from "../define";
import type { WebsiteEntry } from "../types";

const site = { title: "Todd Hamilton", theme: "retro-macintosh-3d" as const };

const SANS = "'Inter', sans-serif";
const MONO = "'JetBrains Mono', monospace";
const SERIF = "'Cormorant Garamond', serif";
const ORIGINAL = ["Inter Tight", "Google Sans Code", "Cormorant Garamond"];

const COLORS = {
  desk: "#f5f5f5",
  ink: "#232324",
  lime: "#e0f27e",
  blue: "#0084ff",
  putty: "#e5ddd0",
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const toddHam: WebsiteEntry = {
  id: "toddham",
  title: site.title,
  theme: site.theme,
  themeDisplayName: "Retro Macintosh 3D & CRT Diorama",
  originalUrl: "https://toddham.com/",
  localDevUrl: "http://localhost:3019/",
  repoPath: "portfolio/toddham",
  description:
    "Design engineer portfolio centered around an interactive 3D Vintage Macintosh and espresso mug running a scanline/glitch/ripple CRT glass shader, zoom-into-CRT project drawers, and a spring-magnified career ruler timeline.",
  tagline: "Interactive 3D Macintosh CRT workstation with glitch/scanline shaders and draggable career ruler.",
  previewThumbnail: "live:th-retro-mac-crt",
  techStack: ["React Three Fiber", "Three.js", "Framer Motion", "GLSL"],
  palette: ["#f5f5f5", "#232324", "#e0f27e", "#0084ff", "#e5ddd0"],
  components: [
    defineComponent(site, {
      id: "th-draggable-experience-timeline",
      name: "Draggable Career Tick Ruler Timeline",
      category: "floating-dock",
      summary:
        "2004–2025 timeline ruler where pointer scrubbing magnifies tick bars along a quadratic curve (1 + i*i*0.85) and highlights matching company tenures.",
      tags: ["about", "career", "drag", "magnify", "ruler", "timeline"],
      motionSpecs: {
        engine: "rAF",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.22, 1, 0.36, 1)",
        duration: "150ms scaleY tick response",
        triggers: "hover",
        notes: "Tick height multiplies smoothly near cursor X while filtering company tenures below.",
        parameters: {
          "Span": "2004 – 2025",
          "Max ScaleY": "1.85x",
        },
      },
      designTokens: {
        fontFamilies: [SANS, MONO],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["1.5px hairline ticks", "acid lime active row"],
      },
      prompt: {
        structure: ["Header with active year badge, horizontal tick ruler card, interactive role rows below."],
        fonts: [SANS, MONO],
        colors: "#f5f5f5 canvas, #0084ff active tick, #e0f27e highlighted job row",
        entrance: "Default aligned to current role (AIProxy).",
        interaction: "Drag or hover horizontally across the ruler ticks, or click any role row to jump.",
        polish: ["Quadratic height magnification", "Two-way list synchronization"],
        accessibility: ["Clickable role list fallback"],
      },
    }),
    defineComponent(site, {
      id: "th-retro-mac-crt",
      name: "Retro Macintosh 3D CRT Shader",
      category: "hero",
      summary:
        "Interactive vintage computer screen featuring animated scanlines, RGB chromatic glitch bursts, wireframe inspection mode, and expanding switch ripples.",
      tags: ["crt shader", "glitch", "macintosh", "retro computer", "scanlines", "todd hamilton"],
      motionSpecs: {
        engine: "Canvas 2D",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.22, 1, 0.36, 1)",
        duration: "60fps CRT scan + ripple burst",
        triggers: "click",
        notes: "Pointer movement gently orbits the vintage desktop rig; selecting a project disk fires a concentric CRT shockwave ring.",
        parameters: {
          "Scanlines": "sin(vUv.y * 180)",
          "Glitch": "Periodic horizontal RGB offset",
        },
      },
      designTokens: {
        fontFamilies: [SANS, MONO, SERIF],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["warm putty #e5ddd0", "acid lime #e0f27e", "glossy CRT glass"],
      },
      prompt: {
        structure: ["Top wireframe/glitch debug pills, centered Macintosh + espresso mug viewport, bottom acid-lime project dock."],
        fonts: [SANS, MONO],
        colors: "#f5f5f5 studio desk, #232324 bezel, #e0f27e acid lime active state",
        entrance: "CRT monitor powers on with subtle scanlines.",
        interaction: "Switch project cartridges along bottom pill dock or toggle Wireframe / CRT Glitch inspect controls.",
        polish: ["Expanding shockwave ripple on disk change", "Mouse-tracked 3D shift"],
        accessibility: ["Clear labeled dock & debug buttons"],
      },
    }),
  ],
};
