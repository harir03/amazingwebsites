import { defineComponent } from "../define";
import type { WebsiteEntry } from "../types";

const site = { title: "Justine Soulié", theme: "tactile-paper-illustration" as const };

const DISPLAY = "'Modak', cursive";
const SANS = "'Inter', sans-serif";
const ORIGINAL = ["Modak", "Inter"];

const COLORS = {
  paper: "#f4f0ed",
  taupe: "#8c8080",
  ink: "#2b2424",
  orange: "#eb5c1b",
  sky: "#8aafca",
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const justineSoulie: WebsiteEntry = {
  id: "justinesoulie",
  title: site.title,
  theme: site.theme,
  themeDisplayName: "Tactile Paper & Illustrated WebGL Portfolio",
  originalUrl: "https://justinesoulie.fr/",
  localDevUrl: "http://localhost:3015/",
  repoPath: "portfolio/justinesoulie",
  description:
    "French visual designer and illustrator featuring an OGL/WebGL curved parabolic image carousel textured with paper grain normals, zig-zag thunder dividers, and an interactive 4-weather About world.",
  tagline: "Curved parabolic WebGL paper carousel paired with an interactive day/night/rainbow/rain sketchbook scene.",
  previewThumbnail: "live:js-curved-paper-carousel",
  techStack: ["Nuxt 3", "OGL / WebGL", "GSAP", "Prismic", "Tailwind CSS"],
  palette: ["#f4f0ed", "#eb5c1b", "#8aafca", "#8c8080", "#2b2424"],
  components: [
    defineComponent(site, {
      id: "js-weather-scene-switcher",
      name: "4-Weather Illustrated About Scene",
      category: "hero",
      summary:
        "Interactive atmospheric canvas transitioning between Day Sunbeams, Night Fireflies, Rainbow Sparkles, and Rainstorms alongside lightning zig-zag dividers.",
      tags: ["about", "illustration", "particles", "sky", "thunder divider", "weather"],
      motionSpecs: {
        engine: "Canvas 2D",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.22, 1, 0.36, 1)",
        duration: "60fps weather simulation",
        triggers: "click",
        notes: "Switching sky state reconfigures sky gradient, celestial arcs, and particle kinematics immediately.",
        parameters: {
          "States": "day | night | rainbow | rain",
          "Particles": "48 ambient droplets / fireflies",
        },
      },
      designTokens: {
        fontFamilies: [DISPLAY, SANS],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["gouache sky gradients", "zig-zag SVG divider"],
      },
      prompt: {
        structure: ["Floating warm paper control card over full-bleed atmospheric sky canvas."],
        fonts: [DISPLAY, SANS],
        colors: "Warm cream overlay, #eb5c1b active pill, dynamic sky tones",
        entrance: "Gentle floating cloud/sun animation.",
        interaction: "Select any of the 4 weather modes to transform sky palette and particle simulation.",
        polish: ["Lightning zig-zag SVG divider", "Organic glow fireflies"],
        accessibility: ["Clear icon + text weather labels"],
      },
    }),
    defineComponent(site, {
      id: "js-curved-paper-carousel",
      name: "Curved Parabolic Paper Image Carousel",
      category: "card-grid",
      summary:
        "Infinite horizontal WebGL card carousel applying a viewport parabolic Z-curve (parabola(ndc.x)), cellulose paper normal texture, and interactive work selector.",
      tags: ["curved carousel", "illustration", "justine soulie", "paper grain", "parabola", "webgl"],
      motionSpecs: {
        engine: "Canvas 2D",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.22, 1, 0.36, 1)",
        duration: "Lerped momentum (factor 0.1)",
        triggers: "scroll-scrub",
        notes: "Cards dynamically scale and bow outward toward the center viewport plane via parabolic interpolation.",
        parameters: {
          "Parabola Curve": "4 * u * (1 - u)",
          "Bump Range": "0.0 - 1.6",
        },
      },
      designTokens: {
        fontFamilies: [DISPLAY, SANS],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["warm paper #f4f0ed", "saturated gouache swatches"],
      },
      prompt: {
        structure: ["Full-height warm paper stage with horizontal wrapped cards and bottom pill selectors."],
        fonts: [DISPLAY, SANS],
        colors: "#f4f0ed paper ground, #eb5c1b vermilion, #8aafca sky blue",
        entrance: "Center card bows gently toward viewer.",
        interaction: "Scroll wheel or click project pills to smoothly glide across the curved paper strip; adjust Parabola Bump slider.",
        polish: ["Parabolic edge bow", "Soft cellulose drop shadows"],
        accessibility: ["Direct pill navigation for all items"],
      },
    }),
  ],
};
