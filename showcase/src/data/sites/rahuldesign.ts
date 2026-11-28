import { defineComponent } from "../define";
import type { WebsiteEntry } from "../types";

const site = { title: "Rahul Bhosale", theme: "grid-audio-mono" as const };

const SANS = "'Inter', sans-serif";
const MONO = "'JetBrains Mono', monospace";
const PIXEL = "'DotGothic16', monospace";
const ORIGINAL = ["Geist", "Geist Mono", "GeistPixelSquare", "Fraunces"];

const COLORS = {
  paper: "#f7f7f7",
  ink: "#0a0a0a",
  polygon: "#8247E5",
  hotstar: "#1523E8",
  housing: "#FFD400",
  tangerine: "#f97316",
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const rahulDesign: WebsiteEntry = {
  id: "rahuldesign",
  title: site.title,
  theme: site.theme,
  themeDisplayName: "Architectural Grid & Audio Instrument Portfolio",
  originalUrl: "https://rahul.design/about",
  localDevUrl: "http://localhost:3016/",
  repoPath: "portfolio/rahuldesign",
  description:
    "Design Director portfolio featuring scroll-driven progressive word fill with sliding focal pill tracking, Matter.js TL;DR physics crash, WebGL metaball orbital rings shader, and an 8-petal Web Audio pentatonic instrument.",
  tagline: "Progressive scroll text fill, Matter.js bio drop, gooey scripts, and playable C4 audio rosette.",
  previewThumbnail: "live:rb-scroll-text-fill",
  techStack: ["Next.js", "WebGL GLSL", "Matter.js", "Web Audio API", "Tailwind CSS"],
  palette: ["#f7f7f7", "#0a0a0a", "#8247E5", "#1523E8", "#FFD400", "#f97316"],
  components: [
    defineComponent(site, {
      id: "rb-scroll-text-fill",
      name: "Progressive Scroll Text Fill & Brand Pills",
      category: "accordion",
      summary:
        "Scroll-scrubbed manifesto illuminating word by word behind a high-contrast focal capsule, highlighting milestones in Polygon violet, Hotstar cobalt, and Housing gold.",
      tags: ["scroll fill", "typography", "bio", "tldr", "highlights", "rahul bhosale"],
      motionSpecs: {
        engine: "rAF",
        easingCurve: EASE,
        easingSource: "cubic-bezier(0.22, 1, 0.36, 1)",
        duration: "Continuous scroll-linked word stepper",
        triggers: "scroll-scrub",
        notes: "Unvisited copy sits at 0.2 opacity until the scroll focal point passes each word token; TL;DR mode detaches filler copy.",
        parameters: {
          "Unlit Opacity": "0.2",
          "Pill Active": "#0a0a0a",
        },
      },
      designTokens: {
        fontFamilies: [SANS, MONO, PIXEL],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["hairline grid paper", "brand-tinted pill badges"],
      },
      prompt: {
        structure: ["Top toggle (All Ears vs TL;DR Drop), word-by-word inline span paragraph, and bottom scroll scrub indicator."],
        fonts: [SANS, MONO],
        colors: "#f7f7f7 paper, #0a0a0a ink, Polygon #8247E5, Hotstar #1523E8, Housing #FFD400",
        entrance: "Immediate subtle highlight of opening tokens.",
        interaction: "Wheel or scrub slider to illuminate every word in sequence; toggle TL;DR Drop.",
        polish: ["Brand-specific pill highlights", "Smooth active scale pop"],
        accessibility: ["Full text stays screen-reader accessible"],
      },
    }),
    defineComponent(site, {
      id: "rb-audio-petal-flower",
      name: "8-Petal Web Audio Rosette & Locale Morph",
      category: "floating-dock",
      summary:
        "Playable 8-petal pentatonic bell instrument responding to clicks and keyboard keys 1–8 alongside a multi-script greeting morph header.",
      tags: ["web audio", "rosette", "instrument", "multi-script", "svg", "interactive"],
      hasAudio: true,
      motionSpecs: {
        engine: "Web Audio",
        easingCurve: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        easingSource: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        duration: "0.55s exponential audio decay",
        triggers: "click",
        notes: "Maps digits 1–8 and petal taps to a C4 minor pentatonic sine synth with color flash feedback.",
        parameters: {
          "Scale": "C4 Minor Pentatonic (8 notes)",
          "Decay": "550ms",
        },
      },
      designTokens: {
        fontFamilies: [SANS, MONO],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["2px architectural SVG strokes"],
      },
      prompt: {
        structure: ["Rotating multi-script greeting header over an 8-petal circular SVG keyboard."],
        fonts: [SANS, MONO],
        colors: "Monochrome rings lighting up in rainbow chime accents",
        entrance: "Greetings cycle every 2.4s.",
        interaction: "Click petals or press keyboard keys 1–8 to trigger harmonic notes.",
        polish: ["Tactile spring petal pop", "Multi-script locale cycle"],
        accessibility: ["Respects Showcase mute control"],
      },
    }),
  ],
};
