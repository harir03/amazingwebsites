import { defineComponent } from "../define";
import type { WebsiteEntry } from "../types";

const site = { title: "Agrumea Farm", theme: "mediterranean-botanical-artisan" as const };

const SERIF = "'Instrument Serif', Georgia, serif";
const SANS = "'Plus Jakarta Sans', -apple-system, sans-serif";
const ORIGINAL = ["Editorial Old", "Helvetica Neue", "Plus Jakarta Sans"];
const COLORS = {
  parchment: "#F8F5EE",
  cream: "#FFFDF9",
  noir: "#1C1917",
  muted: "#57534E",
  terracotta: "#DF5C32",
  olive: "#364B38",
  citrusYellow: "#F5CE43",
};

const SMOOTH_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

export const agrumeaFarm: WebsiteEntry = {
  id: "agrumeafarm",
  title: site.title,
  theme: site.theme,
  themeDisplayName: "Mediterranean Botanical & Artisan Gastronomy",
  originalUrl: "https://www.agrumeafarm.it/en",
  localDevUrl: "http://localhost:3009/",
  repoPath: "ecommerce/agrumeafarm",
  description:
    "A premier Sicilian artisan agriturismo and preserve producer celebrating volcanic soil biodiversity, sun-ripened Val di Noto citrus, Etna pistachios, and slow copper-kettle cooking craft. Winner of Awwwards Site of the Day (Nov 5, 2026).",
  tagline: "Autentici Sapori di Sicilia: sunlit parchment, artisanal jar selectors, and volcanic mineral provenance.",
  previewThumbnail: "live:ag-artisanal-jar-selector",
  techStack: ["Nuxt 3", "Vue 3", "TailwindCSS", "CSS Transitions"],
  palette: ["#DF5C32", "#364B38", "#F5CE43", "#F8F5EE"],
  components: [
    defineComponent(site, {
      id: "ag-artisanal-jar-selector",
      name: "Artisanal Pantry Jar Selector",
      category: "card-grid",
      summary:
        "Interactive Sicilian preserve switcher detailing ingredient breakdowns, origin certifications, and gastronomic pairing recommendations.",
      tags: ["e-commerce", "ingredients", "jar selector", "marmalades", "pairing", "pantry", "pestos", "sicily"],
      motionSpecs: {
        engine: "CSS",
        easingCurve: SMOOTH_EASE,
        easingSource: "cubic-bezier(0.16, 1, 0.3, 1)",
        duration: "0.25s data morph",
        triggers: "click",
        notes: "Clicking product pills seamlessly transitions product images, ingredient breakdown tags, and pairing callouts.",
        parameters: { "Pill Active": "0.15s ease", "Image Fade": "0.3s cubic-bezier(0.16, 1, 0.3, 1)" },
      },
      designTokens: {
        fontFamilies: [SERIF, SANS],
        originalFonts: ORIGINAL,
        colors: COLORS,
        materials: ["cream card background", "terracotta border-left callout", "artisan glass jar shadow"],
      },
      prompt: {
        structure: [
          "Header row with collection category and product pill selectors (Pesto Pistacchio, Arance Rosse, Crema Mandorle).",
          "Two-column product card: left column displays jar image with category badge, right column details name, description, ingredient composition tags, and pairing callout.",
        ],
        fonts: [SERIF + " for product names", SANS + " for ingredient tags and descriptions"],
        colors: "cream #FFFDF9, terracotta #DF5C32, olive #364B38, warm grey #57534E",
        entrance: "Card scales into view with soft paper shadow.",
        interaction: "Selecting a pill updates active jar imagery, percentage telemetry, and culinary pairings.",
        polish: ["Terracotta accented left-border on culinary pairing tips", "Pill hover states"],
        accessibility: ["Keyboard focusable pills with aria-selected states", "Clear semantic hierarchy"],
      },
    }),
  ],
};

