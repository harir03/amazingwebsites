import { defineComponent } from "../define";
import type { WebsiteEntry } from "../types";

const site = { title: "Viki Studio", theme: "dithered-pointcloud-studio" as const };

const SANS = "'Inter Tight', sans-serif";
const MONO = "'IBM Plex Mono', monospace";
const ORIGINAL = ["Inter Tight", "IBM Plex Mono"];

const COLORS = {
  paper: "#f3f3f3",
  stone: "#afaea7",
  charcoal: "#282828",
  terracotta: "#d9532f",
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const vikiStudio: WebsiteEntry = {
  id: "vikistudio",
  title: site.title,
  theme: site.theme,
  themeDisplayName: "Bayer Dithered Point-Cloud & Volume Studio",
  originalUrl: "https://viki-studio.com/en/",
  localDevUrl: "http://localhost:3020/",
  repoPath: "portfolio/vikistudio",
  description:
    "Creative engineering studio featuring an interactive 3D Fibonacci/curl-noise character sphere processed with ordered 4x4 Bayer dithering and ASCII glyph mapping, Bayer flood curtain transitions, and Volume 3D beveled case cards.",
  tagline: "Interactive character sphere with curl-noise cursor vortices, Bayer 4x4 dithering, and Volume 3D cards.",
  previewThumbnail: "live:vs-character-dither-sphere",
  techStack: ["Astro", "Three.js Worker", "GLSL Shaders", "Tailwind CSS"],
  palette: ["#f3f3f3", "#282828", "#afaea7", "#d9532f"],
  components: [
    defineComponent(site, {
      id: "vs-character-dither-sphere",
      name: "Interactive Character Sphere & Bayer Dither",
      category: "particle-system",
      summary:
        "Rotating 3D spherical point cloud sampled via Fibonacci lattice with cursor curl vortex repulsion and live toggleable ASCII glyph, Bayer 4x4 dither, and raw particle passes.",
      tags: ["character sphere", "bayer dither", "ascii", "curl noise", "point cloud", "viki studio"],
      motionSpecs: {
        engine: "Canvas 2D",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.22, 1, 0.36, 1)",
        duration: "60fps curl vortex integration",
        triggers: "hover",
        notes: "Pointer movement applies tangential curl repulsion around cursor radius before spring damping restores spherical symmetry.",
        parameters: {
          "Points": "950 Fibonacci lattice",
          "Modes": "Char Glyphs | Bayer 4x4 | Curl Cloud",
        },
      },
      designTokens: {
        fontFamilies: [SANS, MONO],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["studio paper #f3f3f3", "terracotta #d9532f highlights"],
      },
      prompt: {
        structure: ["Top shader mode switcher pills, full-bleed sphere stage, bottom curl turbulence range slider."],
        fonts: [SANS, MONO],
        colors: "#f3f3f3 ground, #282828 charcoal ink, #d9532f highlight glyphs",
        entrance: "Continuous axial Y rotation.",
        interaction: "Move cursor across the sphere to part and swirl particles along curl vectors; toggle between ASCII, Bayer 4x4, and raw point cloud.",
        polish: ["Specular-mapped terracotta highlights", "Spring return constraints"],
        accessibility: ["Keyboard selectable render mode buttons"],
      },
    }),
    defineComponent(site, {
      id: "vs-bayer-curtain-reveal",
      name: "Volume 3D Beveled Case Grid",
      category: "card-grid",
      summary:
        "Case study grid switching between perspective Volume 3D beveled cards reacting to cursor tilt and clean Flat 2D editorial layout.",
      tags: ["3d bevel", "volume toggle", "cards", "grid", "perspective"],
      motionSpecs: {
        engine: "CSS",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.22, 1, 0.36, 1)",
        duration: "300ms tilt return",
        triggers: "hover",
        notes: "Pointer position tilts cards up to +/-16deg across X/Y axes when Volume 3D mode is active.",
        parameters: {
          "Perspective": "1000px",
          "Tilt Range": "+/-16deg",
        },
      },
      designTokens: {
        fontFamilies: [SANS, MONO],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["white beveled cards", "subtle inset bottom lip"],
      },
      prompt: {
        structure: ["Header with Volume 3D / Flat 2D toggle above a 3-column card grid."],
        fonts: [SANS, MONO],
        colors: "#f3f3f3 ground, #282828 charcoal, #d9532f accent",
        entrance: "Crisp static mount.",
        interaction: "Toggle Volume 3D vs Flat 2D and hover cards to inspect 3D extrusion.",
        polish: ["Bevel inset edge shadow", "Instant mode toggle"],
        accessibility: ["Contrast-checked monochrome palette"],
      },
    }),
  ],
};
