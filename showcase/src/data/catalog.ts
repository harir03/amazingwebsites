import { agrumeaFarm } from "./sites/agrumeafarm";
import { alanMenken } from "./sites/alanmenken";
import { belgradeArbor } from "./sites/belgradearbor";
import { dontLookUp } from "./sites/dontlookup";
import { emotionAgency } from "./sites/emotionagency";
import { extrafazant } from "./sites/extrafazant";
import { heronAi } from "./sites/heronai";
import { helloMonday } from "./sites/hellomonday";
import { overworldAudio } from "./sites/overworldaudio";
import { recursive } from "./sites/recursive";
import { sweetTape } from "./sites/sweettape";
import { theDesignSociety } from "./sites/thedesignsociety";
import { zrkTechnology } from "./sites/zrk";
import { justinJefferson } from "./sites/justinjefferson";
import { vivMgmt } from "./sites/vivmgmt";
import { guillaumeZhu } from "./sites/guillaumezhu";
import { adrienLamy } from "./sites/adrienlamy";
import { sixGStudio } from "./sites/6gstudio";
import { justineSoulie } from "./sites/justinesoulie";
import { rahulDesign } from "./sites/rahuldesign";
import { huyPhan } from "./sites/huyml";
import { toddHam } from "./sites/toddham";
import { vikiStudio } from "./sites/vikistudio";
import type { ComponentItem, WebsiteEntry } from "./types";

export type { ComponentCategory, ComponentItem, ThemeArchetype, WebsiteEntry } from "./types";

export const CATALOG: WebsiteEntry[] = [
  theDesignSociety,
  heronAi,
  recursive,
  helloMonday,
  alanMenken,
  dontLookUp,
  emotionAgency,
  belgradeArbor,
  sweetTape,
  overworldAudio,
  extrafazant,
  agrumeaFarm,
  zrkTechnology,
  justinJefferson,
  vivMgmt,
  guillaumeZhu,
  adrienLamy,
  sixGStudio,
  justineSoulie,
  rahulDesign,
  huyPhan,
  toddHam,
  vikiStudio,
];

export interface CatalogComponent extends ComponentItem {
  site: WebsiteEntry;
}

export const ALL_COMPONENTS: CatalogComponent[] = CATALOG.flatMap((site) => site.components.map((c) => ({ ...c, site })));

export const COMPONENT_BY_ID = new Map(ALL_COMPONENTS.map((c) => [c.id, c]));

export const STATS = {
  sites: CATALOG.length,
  components: ALL_COMPONENTS.length,
  curves: new Set(ALL_COMPONENTS.map((c) => c.motionSpecs.easingCurve.replace(/\s+/g, ""))).size,
};
