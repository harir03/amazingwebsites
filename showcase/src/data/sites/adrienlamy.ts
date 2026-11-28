import { defineComponent } from "../define";
import type { WebsiteEntry } from "../types";

const site = { title: "Adrien Lamy", theme: "crimson-comic-puppet" as const };

const DISPLAY = "'Bangers', 'Space Grotesk', sans-serif";
const SANS = "'Space Grotesk', sans-serif";
const ORIGINAL = ["Comic CAT", "Inter"];

const COLORS = {
  crimson: "#ff0b36",
  obsidian: "#0e0e0e",
  white: "#ffffff",
  pink: "#f692ff",
};

const ELASTIC = "cubic-bezier(0.34, 1.56, 0.64, 1)";

export const adrienLamy: WebsiteEntry = {
  id: "adrienlamy",
  title: site.title,
  theme: site.theme,
  themeDisplayName: "Crimson WebGL Comic Puppet Portfolio",
  originalUrl: "https://adrienlamy.fr/",
  localDevUrl: "http://localhost:3013/",
  repoPath: "portfolio/adrienlamy",
  description:
    "Interactive 2.5D character portfolio opening on a crimson WebGL flaming skull intro with pointer flowmap mosaic portals revealing the illustrated Adrien puppet across 5 clickable expressions and an elastic character-squish project drawer.",
  tagline: "Opening skull intro morphing via crimson WebGL mosaic flowmaps into an expressive character rig and elastic comic typography.",
  previewThumbnail: "live:al-skull-intro-puppet",
  techStack: ["Vue 3", "Three.js", "WebGL GLSL", "GSAP", "Tailwind CSS"],
  palette: ["#ff0b36", "#0e0e0e", "#ffffff", "#f692ff"],
  components: [
    defineComponent(site, {
      id: "al-skull-intro-puppet",
      name: "Opening Skull Intro & Mosaic Puppet Reveal",
      category: "hero",
      summary:
        "Dual-scene crimson WebGL canvas compositing a layered flaming skull and cartoon puppet connected by cursor velocity flowmap dithering and clickable expression states.",
      tags: ["skull intro", "webgl", "flowmap", "dithering", "puppet", "parallax", "interactive"],
      motionSpecs: {
        engine: "Canvas 2D",
        easingCurve: ELASTIC,
        easingSource: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        duration: "Continuous 60fps flowmap dissipation",
        triggers: "hover",
        notes: "Pointer movement paints into a 2D flow buffer sampled in a mosaic grid fragment shader to dither between the flaming skull and expression puppet.",
        parameters: {
          "Mosaic Grid": "26x15 cells",
          "Expressions": "default | laugh | wow | meh | pout",
          "Jaw Bounce": "Spring decay 0.88",
        },
      },
      designTokens: {
        fontFamilies: [DISPLAY, SANS],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["saturated crimson #ff0b36", "thick comic outlines #0e0e0e"],
      },
      prompt: {
        structure: [
          "Fullscreen WebGL mosaic canvas.",
          "Top floating pill bar to toggle primary scene and mouth expressions.",
        ],
        fonts: [DISPLAY],
        colors: "Crimson #ff0b36, ink black #0e0e0e, bubblegum pink #f692ff",
        entrance: "Opens on flaming parallax skull intro.",
        interaction: "Move cursor across screen to tear mosaic portals into the opposite character; click face to clatter jaw and cycle expressions.",
        polish: ["Multi-layer parallax eye tracking", "Step-animated flame tendrils"],
        accessibility: ["Explicit expression toggle pills"],
      },
    }),
    defineComponent(site, {
      id: "al-elastic-squish-cta",
      name: "Elastic SplitText Squish Project Directory",
      category: "accordion",
      summary:
        "Comic-styled project listing with staggered per-letter horizontal compression and spring bounce on hover plus instant email clipboard feedback.",
      tags: ["splittext", "elastic", "squish", "directory", "copy email", "project list"],
      motionSpecs: {
        engine: "CSS",
        easingCurve: ELASTIC,
        easingSource: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        duration: "0.46s per letter + 16ms stagger",
        triggers: "hover",
        notes: "Each character compresses along X while sliding horizontally with a cumulative wave delay.",
        parameters: {
          "Scale X": "1.0 -> 0.84 -> 1.0",
          "Char Delay": "16ms",
        },
      },
      designTokens: {
        fontFamilies: [DISPLAY, SANS],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["bold comic display", "2px ink borders"],
      },
      prompt: {
        structure: [
          "Header with copy-email pill button showing temporary Copied! confirmation.",
          "Rows splitting each project title into animated letter spans.",
        ],
        fonts: [DISPLAY, SANS],
        colors: "White canvas, deep ink #0e0e0e, crimson highlight #ff0b36",
        entrance: "Clean staggered vertical rows.",
        interaction: "Hover rows to trigger staggered letter squish; click email pill to copy address.",
        polish: ["Comic display weight", "Instant Copied! micro-feedback"],
        accessibility: ["Full keyboard click buttons"],
      },
    }),
  ],
};
