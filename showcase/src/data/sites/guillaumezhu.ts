import { defineComponent } from "../define";
import type { WebsiteEntry } from "../types";

const site = { title: "Guillaume Zhu", theme: "chromatic-kinetic-portfolio" as const };

const SANS = "'Plus Jakarta Sans', 'Space Grotesk', sans-serif";
const DISPLAY = "'Space Grotesk', 'Plus Jakarta Sans', sans-serif";
const ORIGINAL = ["CabinetGrotesk-Variable", "Satoshi-Variable"];

const COLORS = {
  cream: "#f5e7df",
  dark: "#1f1d1d",
  coral: "#ff6b4a",
  violet: "#9b7cff",
  amber: "#f6c177",
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const guillaumeZhu: WebsiteEntry = {
  id: "guillaumezhu",
  title: site.title,
  theme: site.theme,
  themeDisplayName: "Chromatic Kinetic WebGL & Physics Portfolio",
  originalUrl: "https://guillaumezhu.com/",
  localDevUrl: "http://localhost:3017/",
  repoPath: "portfolio/guillaumezhu",
  description:
    "Art Director & Creative Developer portfolio combining a WebGL value-noise preloader, chrome Fresnel chromatic ripple 3D logo, scrambled elastic manifesto, trajectory scroll text distortion shader, 3D flip radial toolkit wheel, Matter.js spring-physics project index, and wavy SVG textPath footer.",
  tagline: "Art direction meets creative code with WebGL liquid distortion shaders, Matter.js typography, and 3D wheel decks.",
  previewThumbnail: "live:gz-scroll-text-distortion",
  techStack: ["Three.js", "WebGL GLSL", "GSAP ScrollTrigger", "Lenis", "Matter.js"],
  palette: ["#f5e7df", "#1f1d1d", "#ff6b4a", "#9b7cff", "#f6c177"],
  components: [
    defineComponent(site, {
      id: "gz-scroll-text-distortion",
      name: "WebGL Trajectory Distortion & Split Curtain",
      category: "hero",
      summary:
        "Interactive WebGL TRAJECTORY_MAPPING fragment shader with pointer velocity liquid warp, inward split curtains, and hollow -webkit-text-stroke hover reveal.",
      tags: ["webgl", "glsl", "distortion", "scroll", "split curtain", "hollow stroke", "trajectory"],
      motionSpecs: {
        engine: "rAF",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.22, 1, 0.36, 1)",
        duration: "Continuous 60fps GLSL shader + 0.5s curtain split",
        triggers: "scroll-scrub",
        notes: "Pointer velocity feeds smoothed u_velocity into the WebGL fragment shader while split curtains pinch inward on 'Today I bridge / the two.'",
        parameters: {
          "Idle Flow": "u_idleStrength: 0.012",
          "Mouse Radius": "0.38 UV units",
          "Stroke": "1.5px -webkit-text-stroke",
        },
      },
      designTokens: {
        fontFamilies: [DISPLAY, SANS],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["warm cream #f5e7df", "obsidian #1f1d1d", "chromatic mesh gradients"],
      },
      prompt: {
        structure: [
          "Split-curtain stage with dark framing bars pinching inward from left and right edges.",
          "Fullscreen WebGL shader canvas rendering continuous UV sine/cosine flow + mouse velocity wake.",
          "Centered hollow-stroke display headline that fills solid cream on hover.",
        ],
        fonts: [DISPLAY + " for kinetic headlines"],
        colors: "#1f1d1d dark canvas, #f5e7df cream foreground, #ff6b4a coral accent",
        entrance: "Curtains pinch inward as trajectory transitions into split stage.",
        interaction: "Move cursor across the backdrop to disturb UV ripples; adjust beat selector or curtain slider.",
        polish: ["Hollow -webkit-text-stroke hover fill", "Damped pointer velocity smoothing"],
        accessibility: ["Prefers-reduced-motion freezes idle UV animation"],
      },
    }),
    defineComponent(site, {
      id: "gz-radial-toolkit-wheel",
      name: "Dual-Side 3D Flip Radial Toolkit Wheel",
      category: "card-grid",
      summary:
        "Trigonometric polar card carousel that ripples adjacent cards on click and flips 180 degrees in 3D space between Front-End stack and Art Direction tools.",
      tags: ["radial wheel", "3d flip", "cards", "toolkit", "ripple", "backface"],
      motionSpecs: {
        engine: "CSS",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        duration: "0.7s 180deg flip · 0.48s neighbor ripple",
        triggers: "click",
        notes: "Cards sit on a polar arc with proportional tilt; clicking triggers cascading distance-delayed scale pulses.",
        parameters: {
          "Perspective": "1200px",
          "Flip Axis": "rotateY(180deg)",
          "Ripple Step": "45ms per hop",
        },
      },
      designTokens: {
        fontFamilies: [DISPLAY, SANS],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["translucent glass cards", "1px warm borders"],
      },
      prompt: {
        structure: [
          "Top deck header with active discipline badge and Flip Deck 180° button.",
          "Polar arc container positioning 7–8 tool cards evenly along a curved radius.",
        ],
        fonts: [DISPLAY],
        colors: "#1f1d1d surface with #f6c177 amber and #9b7cff violet tool badges",
        entrance: "Cards pop radially with elastic scale.",
        interaction: "Click any card to propagate an elastic bounce wave across neighbors, or toggle Flip Deck 180°.",
        polish: ["3D perspective flip", "Color-coded monogram chips"],
        accessibility: ["Keyboard focusable card buttons"],
      },
    }),
    defineComponent(site, {
      id: "gz-magnetic-letter-projects",
      name: "Spring Physics Magnetic Letter Projects",
      category: "accordion",
      summary:
        "Project list where every character sits on a damped spring body excited by scroll velocity, parting neighboring letters on hover to reveal tilted preview cards.",
      tags: ["matter-js", "spring physics", "magnetic text", "projects", "preview card"],
      motionSpecs: {
        engine: "rAF",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        duration: "60fps damped spring constraint",
        triggers: "hover",
        notes: "Per-glyph vertical velocity kicks excite individual characters with randomized weights before settling.",
        parameters: {
          "Stiffness": "0.14",
          "Damping": "0.84",
          "Hover Spread": "18px max",
        },
      },
      designTokens: {
        fontFamilies: [DISPLAY, SANS],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["warm cream paper", "floating tilted photo cards"],
      },
      prompt: {
        structure: [
          "Full-width project rows divided by hairline borders.",
          "Each project title split into individual interactive glyph spans with hidden thumbnail popups.",
        ],
        fonts: [DISPLAY],
        colors: "#f5e7df paper background, #1f1d1d typography, #ff6b4a active letter",
        entrance: "Vertical velocity impulses excite letters like weighted pins.",
        interaction: "Scroll, wheel, or click Impulse Kick; hover any individual letter to part neighbors and pop a tilted project preview.",
        polish: ["Tilted preview card rotation", "Per-character spring weight variance"],
        accessibility: ["Full row semantic grouping"],
      },
    }),
  ],
};
