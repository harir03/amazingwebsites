import { defineComponent } from "../define";
import type { WebsiteEntry } from "../types";

const site = { title: "Huy Phan", theme: "editorial-magazine-3d" as const };

const SERIF = "'Cormorant Garamond', serif";
const SANS = "'Space Grotesk', sans-serif";
const MONO = "'JetBrains Mono', monospace";
const ORIGINAL = ["BT Grotesk", "BT Glyphius Regular", "Louize Trial"];

const COLORS = {
  stone: "#f6f5f2",
  obsidian: "#1e1e1e",
  cobalt: "#0e2a47",
  terracotta: "#b54434",
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const huyPhan: WebsiteEntry = {
  id: "huyml",
  title: site.title,
  theme: site.theme,
  themeDisplayName: "Editorial Head Reveal & 3D Magazine Stack",
  originalUrl: "https://huyml.co/",
  localDevUrl: "http://localhost:3018/",
  repoPath: "portfolio/huyml",
  description:
    "Creative Director portfolio blending a push-wipe counter loader, interactive cursor spotlight head reveal canvas, and Three.js hinged 3D magazine stack paired with live project color palettes.",
  tagline: "Interactive contour head reveal spotlight paired with hinged 3D WebGL magazine pages and swatch metadata.",
  previewThumbnail: "live:hp-interactive-head-reveal",
  techStack: ["Framer", "Three.js", "GSAP", "WebGL Shaders"],
  palette: ["#f6f5f2", "#1e1e1e", "#0e2a47", "#b54434", "#6fa8dc"],
  components: [
    defineComponent(site, {
      id: "hp-interactive-head-reveal",
      name: "Interactive Cursor Head Reveal Spotlight",
      category: "hero",
      summary:
        "Dual-pass procedural bust stage where pointer movement sweeps a circular clipping portal revealing glowing topographic contours and visor accents beneath a matte monochrome bust.",
      tags: ["head reveal", "spotlight", "wireframe", "contour", "cursor", "huy phan"],
      motionSpecs: {
        engine: "Canvas 2D",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.22, 1, 0.36, 1)",
        duration: "60fps damped cursor follow",
        triggers: "hover",
        notes: "Pointer movement tilts head layers and guides the circular reveal lens; idle mode orbits gently across the silhouette.",
        parameters: {
          "Lens Radius": "96px breathing",
          "Mask Modes": "Sculpted | Topographic Wire",
        },
      },
      designTokens: {
        fontFamilies: [SERIF, SANS, MONO],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["matte obsidian #18181b", "topographic coral & cobalt wire"],
      },
      prompt: {
        structure: ["Full-bleed portrait canvas with Invert Silhouette toggle pill and bottom editorial credit."],
        fonts: [SERIF, MONO],
        colors: "#18181b dark ground, coral #ff6b4a wireframe contours, #60a5fa rim highlights",
        entrance: "Gentle orbiting spotlight when cursor is idle.",
        interaction: "Move cursor across the head silhouette to reveal underlying wireframe geometry; click Invert Silhouette to swap layers.",
        polish: ["Breathing lens outline", "Subtle cursor-tilt parallax"],
        accessibility: ["Manual invert toggle button"],
      },
    }),
    defineComponent(site, {
      id: "hp-draggable-project-stack",
      name: "Hinged 3D Magazine & Swatch Stack",
      category: "card-grid",
      summary:
        "Perspective book-spine stack fanning project covers around their left edge on scroll or click, synced with CenteredProjectInfoStack 3-swatch color palettes.",
      tags: ["3d magazine", "hinge", "swatch palette", "copy email", "editorial"],
      motionSpecs: {
        engine: "CSS",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.22, 1, 0.36, 1)",
        duration: "0.5s spine leaf rotation",
        triggers: "click",
        notes: "Pages pivot around transform-origin: left center while stacking back by Z offset.",
        parameters: {
          "Perspective": "1000px",
          "Turn Angle": "-135deg open leaf",
        },
      },
      designTokens: {
        fontFamilies: [SANS, MONO],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["off-white paper #f6f5f2", "project 3-swatch chips"],
      },
      prompt: {
        structure: ["Top counter + CopyEmail button, hinged center 3D page fan, bottom metadata & 3-swatch color chips."],
        fonts: [SANS, MONO],
        colors: "#f6f5f2 ground, #1e1e1e ink, per-project triad palettes",
        entrance: "Pages fan along spine hinge.",
        interaction: "Scroll wheel or click pages to leaf through the stack; click hello@huyml.co to copy.",
        polish: ["Spine left-hinge transform", "Dynamic triad swatch preview"],
        accessibility: ["Direct click targets on every leaf"],
      },
    }),
  ],
};
