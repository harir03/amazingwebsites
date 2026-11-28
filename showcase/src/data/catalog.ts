import type { ComponentItem, WebsiteEntry } from "./types";
import { sixGStudio } from "./sites/6gstudio";
import { adrienLamy } from "./sites/adrienlamy";
import { agrumeaFarm } from "./sites/agrumeafarm";
import { alanMenken } from "./sites/alanmenken";
import { belgradeArbor } from "./sites/belgradearbor";
import { dontLookUp } from "./sites/dontlookup";
import { emotionAgency } from "./sites/emotionagency";
import { extrafazant } from "./sites/extrafazant";
import { guillaumeZhu } from "./sites/guillaumezhu";
import { helloMonday } from "./sites/hellomonday";
import { heronAi } from "./sites/heronai";
import { huyPhan } from "./sites/huyml";
import { justineSoulie } from "./sites/justinesoulie";
import { justinJefferson } from "./sites/justinjefferson";
import { overworldAudio } from "./sites/overworldaudio";
import { rahulDesign } from "./sites/rahuldesign";
import { recursive } from "./sites/recursive";
import { sweetTape } from "./sites/sweettape";
import { theDesignSociety } from "./sites/thedesignsociety";
import { toddHam } from "./sites/toddham";
import { vikiStudio } from "./sites/vikistudio";
import { vivMgmt } from "./sites/vivmgmt";
import { zrkTechnology } from "./sites/zrk";

export interface CatalogComponent extends ComponentItem {
  site: WebsiteEntry;
}

export const CATALOG: WebsiteEntry[] = [
  sixGStudio,
  adrienLamy,
  agrumeaFarm,
  alanMenken,
  belgradeArbor,
  dontLookUp,
  emotionAgency,
  extrafazant,
  guillaumeZhu,
  helloMonday,
  heronAi,
  huyPhan,
  justinJefferson,
  justineSoulie,
  overworldAudio,
  rahulDesign,
  recursive,
  sweetTape,
  theDesignSociety,
  toddHam,
  vikiStudio,
  vivMgmt,
  zrkTechnology,
];

export const ALL_COMPONENTS: CatalogComponent[] = CATALOG.flatMap((site) =>
  site.components.map((c) => ({ ...c, site })),
).sort((a, b) => a.name.localeCompare(b.name));

export const COMPONENT_BY_ID = new Map(ALL_COMPONENTS.map((c) => [c.id, c]));

export const STATS = {
  sites: CATALOG.length,
  components: ALL_COMPONENTS.length,
  curves: new Set(ALL_COMPONENTS.map((c) => c.motionSpecs.easingCurve.replace(/\s+/g, ""))).size,
};
