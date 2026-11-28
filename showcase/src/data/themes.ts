import type { ComponentCategory, ThemeArchetype } from "./types";

export interface ThemeMeta {
  id: ThemeArchetype;
  name: string;
  short: string;
  /** Pen colour for this theme in the hub (curves, swatches). Dark enough to read on the paper background. */
  accent: string;
  blurb: string;
}

export const THEMES: ThemeMeta[] = [
  {
    id: "difference-orbit-studio",
    name: "Difference 3D Orbit & Studio Telemetry",
    short: "3D Orbit",
    accent: "#ff295e",
    blurb: "Helical 3D orbit gallery with parabolic card bend shaders, Paris/Seoul clocks, and Web Audio synthesis.",
  },
  {
    id: "tactical-aerospace-hud",
    name: "Tactical Defense Aerospace & HUD Telemetry",
    short: "Aerospace HUD",
    accent: "#ff5500",
    blurb: "Targeting crosshairs, live coordinate telemetry, radar sweep grids, military threat matrices.",
  },
  {
    id: "athletic-fashion-editorial",
    name: "Athletic High-Fashion Editorial & Signature Archive",
    short: "Athletic Fashion",
    accent: "#fde047",
    blurb: "3D holographic collectible cards, yardline scrub rails, NFL gridiron power, haute couture streetwear.",
  },
  {
    id: "architectural-botanical",
    name: "Architectural Botanical & Forest Editorial",
    short: "Botanical Canopy",
    accent: "#2f5c38",
    blurb: "Organic tree facades, frosted forest pills, architectural CAD blueprints.",
  },
  {
    id: "brutalist-pixel",
    name: "Brutalist Pixel & Kinetic Editorial",
    short: "Brutalist Pixel",
    accent: "#5f7d00",
    blurb: "High-contrast monochrome, pixel curtains, kinetic type, CRT grain.",
  },
  {
    id: "dithered-pointcloud-studio",
    name: "Bayer Dithered Point-Cloud & Volume Studio",
    short: "Character Sphere",
    accent: "#d9532f",
    blurb: "Interactive 3D character sphere with curl-noise cursor vortices, Bayer 4x4 dithering, and Volume 3D cards.",
  },
  {
    id: "cinematic-serif",
    name: "Cinematic Storybook & Musical Orchestration",
    short: "Cinematic Serif",
    accent: "#8a6a2c",
    blurb: "Signature draws, synced sound, storybook serif accordions.",
  },
  {
    id: "crimson-comic-puppet",
    name: "Crimson WebGL Comic Puppet Portfolio",
    short: "Comic Puppet",
    accent: "#ff0b36",
    blurb: "Opening skull intro flowmap mosaic shader, expression-switching 2.5D puppet, and elastic SplitText squish.",
  },
  {
    id: "compute-particles",
    name: "GPGPU Compute Particle Surrealism",
    short: "Compute Particles",
    accent: "#6a3beb",
    blurb: "Morphing particle fields, glass docks, audio-gated entrances.",
  },
  {
    id: "minimalist-editorial-monolith",
    name: "Minimalist Editorial & Photography Agency Monolith",
    short: "Editorial Monolith",
    accent: "#18181b",
    blurb: "Staggered chromatic artist galleries, Garamond Narrow high-fashion typography, live studio timezones, Quentin easing.",
  },
  {
    id: "glassmorphic-fintech",
    name: "Clean Glassmorphic Fintech",
    short: "Fintech Glass",
    accent: "#23806a",
    blurb: "Frosted glass pills, luminous 1px borders, soft blur reveals.",
  },
  {
    id: "gamified-canvas",
    name: "Gamified Three.js & Canvas Satire",
    short: "Gamified Canvas",
    accent: "#c99200",
    blurb: "Cartoon HUDs, CSS 3D coin physics, procedural Web Audio.",
  },
  {
    id: "editorial-magazine-3d",
    name: "Editorial Head Reveal & 3D Magazine Stack",
    short: "Head Reveal 3D",
    accent: "#1e1e1e",
    blurb: "Interactive cursor contour head reveal spotlight paired with hinged WebGL magazine pages and triad palettes.",
  },
  {
    id: "kinetic-video-editorial",
    name: "Kinetic Video & Playful Motion Editorial",
    short: "Kinetic Video",
    accent: "#0038ff",
    blurb: "Magnetic physics collages, 3D pinned card stack decks, inertia momentum hovers, cursor marquee tickers.",
  },
  {
    id: "chromatic-kinetic-portfolio",
    name: "Chromatic Kinetic WebGL & Physics Portfolio",
    short: "Kinetic WebGL",
    accent: "#ff6b4a",
    blurb: "Fresnel chromatic ripples, scroll text distortion shaders, radial 3D card wheels, and Matter.js letter physics.",
  },
  {
    id: "mediterranean-botanical-artisan",
    name: "Mediterranean Botanical & Artisan Gastronomy",
    short: "Mediterranean Artisan",
    accent: "#df5c32",
    blurb: "Warm linen parchment, Sicilian terracotta, Etna volcanic minerals, slow-cooked pantry jars.",
  },
  {
    id: "tactile-paper-illustration",
    name: "Tactile Paper & Illustrated WebGL Portfolio",
    short: "Paper Carousel",
    accent: "#eb5c1b",
    blurb: "Parabolic curved image carousel textured with paper grain normals and 4-weather illustrated scenes.",
  },
  {
    id: "retro-macintosh-3d",
    name: "Retro Macintosh 3D & CRT Diorama",
    short: "Retro CRT",
    accent: "#0084ff",
    blurb: "Procedural 3D vintage Macintosh running CRT scanline/glitch/ripple shaders and draggable career ruler.",
  },
  {
    id: "grid-audio-mono",
    name: "Architectural Grid & Audio Instrument Portfolio",
    short: "Scroll Text Fill",
    accent: "#f97316",
    blurb: "Progressive word-by-word scroll text fill, Matter.js TL;DR physics crash, and playable C4 audio rosette.",
  },
  {
    id: "sonic-interactive",
    name: "Interactive Sonic & Game Audio Architecture",
    short: "Sonic Spectrum",
    accent: "#65a30d",
    blurb: "Web Audio harmonic visualizers, multi-stem mixing decks, studio noir.",
  },
  {
    id: "tactile-pop-ecommerce",
    name: "Tactile Pop & Kinetic Tape E-Commerce",
    short: "Tactile Pop Tape",
    accent: "#d97706",
    blurb: "Jagged adhesive strips, jaunty tilts, vibrant pop product carousels.",
  },
  {
    id: "technical-cad",
    name: "Technical CAD & Blueprint Precision",
    short: "Technical CAD",
    accent: "#c43a0c",
    blurb: "Drafting grids, coordinate readouts, hairline rules, isometric wireframes.",
  },
  {
    id: "webgl-fluid",
    name: "Creative Agency WebGL Fluidity",
    short: "WebGL Fluid",
    accent: "#c2457a",
    blurb: "Canvas physics, springy bezier menus, cursor-reactive surfaces.",
  },
];

export const THEME_BY_ID = Object.fromEntries(THEMES.map((t) => [t.id, t])) as Record<ThemeArchetype, ThemeMeta>;

export const CATEGORIES: { id: ComponentCategory; label: string }[] = [
  { id: "accordion", label: "Accordions" },
  { id: "card-grid", label: "Card Grids" },
  { id: "floating-dock", label: "Docks" },
  { id: "footer", label: "Footers" },
  { id: "hero", label: "Heroes" },
  { id: "loader", label: "Loaders" },
  { id: "navbar", label: "Navbars" },
  { id: "particle-system", label: "Particles" },
];

export const CATEGORY_LABEL: Record<ComponentCategory, string> = {
  navbar: "Navbar",
  hero: "Hero",
  accordion: "Accordion",
  "floating-dock": "Dock",
  loader: "Loader",
  "particle-system": "Particles",
  "card-grid": "Card Grid",
  footer: "Footer",
};
