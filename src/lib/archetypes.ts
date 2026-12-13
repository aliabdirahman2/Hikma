import type { ElementKey } from "@/components/TemperamentWheel";
import type { PsychospiritualProfile, TemperamentBalance } from "./types";

export type CoreDrive =
  | "Leave a Mark"
  | "Spiritual Journey"
  | "Connect to Others"
  | "Provide Structure";

export type ElementName = "Fire" | "Air" | "Water" | "Earth";
export type DevelopmentalLayer = "Persona" | "Ego" | "Soul";

export type ArchetypeId =
  | "hero"
  | "outlaw"
  | "magician"
  | "explorer"
  | "innocent"
  | "sage"
  | "jester"
  | "everyman"
  | "lover"
  | "caregiver"
  | "ruler"
  | "creator";

export interface ArchetypeDefinition {
  id: ArchetypeId;
  name: string;
  subtitle: string;
  image: string;
  drive: CoreDrive;
  elementKey: ElementKey;
  element: ElementName;
  temperament: string;
  classicalTerm: string;
  layer: DevelopmentalLayer;
  summary: string;
  shadowLeak: string;
  counterWeapon: string;
  counterMove: string;
  color: string;
}

export const ARCHETYPES: Record<ArchetypeId, ArchetypeDefinition> = {
  // FIRE (Choleric / Ruh) — Leave a Mark
  hero: {
    id: "hero",
    name: "The Hero",
    subtitle: "The Champion",
    image: "/archetypes/hero.jpg",
    drive: "Leave a Mark",
    elementKey: "choleric",
    element: "Fire",
    temperament: "Choleric",
    classicalTerm: "Ruh",
    layer: "Persona",
    summary:
      "Proving worth through courage, hustle, and overcoming external obstacles.",
    shadowLeak: "Pushing force outward to prove worth (The Intimidator).",
    counterWeapon: "The Sai",
    counterMove: "Defensive Pull — Hold stillness for 10 seconds before acting.",
    color: "#EF4444",
  },
  outlaw: {
    id: "outlaw",
    name: "The Outlaw",
    subtitle: "The Rebel",
    image: "/archetypes/outlaw.jpg",
    drive: "Leave a Mark",
    elementKey: "choleric",
    element: "Fire",
    temperament: "Choleric",
    classicalTerm: "Ruh",
    layer: "Ego",
    summary:
      "Dismantling rules and structures that block autonomy or truth.",
    shadowLeak: "Detached manipulation or burning bridges just to feel free.",
    counterWeapon: "The Sai",
    counterMove: "Defensive Pull — Transform what is broken without forcing compliance.",
    color: "#EF4444",
  },
  magician: {
    id: "magician",
    name: "The Magician",
    subtitle: "The Visionary",
    image: "/archetypes/magician.jpg",
    drive: "Leave a Mark",
    elementKey: "choleric",
    element: "Fire",
    temperament: "Choleric",
    classicalTerm: "Ruh",
    layer: "Soul",
    summary:
      "Inner alchemy—transforming reality cleanly without forcing compliance.",
    shadowLeak: "Integrated mastery of willpower and pure intention.",
    counterWeapon: "The Sai",
    counterMove: "Equanimity — Direct heat into clean, effortless transformation.",
    color: "#EF4444",
  },

  // AIR (Sanguine / Aql) — Spiritual Journey
  explorer: {
    id: "explorer",
    name: "The Explorer",
    subtitle: "The Wanderer",
    image: "/archetypes/explorer.jpg",
    drive: "Spiritual Journey",
    elementKey: "sanguine",
    element: "Air",
    temperament: "Sanguine",
    classicalTerm: "Aql",
    layer: "Persona",
    summary:
      "Seeking new ideas and freedom to avoid being boxed in.",
    shadowLeak: "Scattering energy into endless novelty and questioning (The Interrogator).",
    counterWeapon: "The Bo Staff",
    counterMove: "Grounded Redirect — Anchor curiosity into one clear, honest question.",
    color: "#F59E0B",
  },
  innocent: {
    id: "innocent",
    name: "The Innocent",
    subtitle: "The Optimist",
    image: "/archetypes/innocent.jpg",
    drive: "Spiritual Journey",
    elementKey: "sanguine",
    element: "Air",
    temperament: "Sanguine",
    classicalTerm: "Aql",
    layer: "Ego",
    summary:
      "Holding onto faith, optimism, and the search for pure truth (Fitrah).",
    shadowLeak: "Innocent denial / Ghaflah—avoiding harsh truths to stay comfortable.",
    counterWeapon: "The Bo Staff",
    counterMove: "Grounded Redirect — Pair pure hope with clear-eyed observation.",
    color: "#F59E0B",
  },
  sage: {
    id: "sage",
    name: "The Sage",
    subtitle: "The Seeker of Truth",
    image: "/archetypes/sage.jpg",
    drive: "Spiritual Journey",
    elementKey: "sanguine",
    element: "Air",
    temperament: "Sanguine",
    classicalTerm: "Aql",
    layer: "Soul",
    summary:
      "Purified intellect (Aql)—seeing reality clearly without illusion or judgment.",
    shadowLeak: "Integrated clarity, discernment, and calm truth-seeking.",
    counterWeapon: "The Bo Staff",
    counterMove: "Discernment — Witness what is true without needing to interrogate.",
    color: "#F59E0B",
  },

  // WATER (Phlegmatic / Qalb) — Connect to Others
  jester: {
    id: "jester",
    name: "The Jester",
    subtitle: "The Entertainer",
    image: "/archetypes/jester.jpg",
    drive: "Connect to Others",
    elementKey: "phlegmatic",
    element: "Water",
    temperament: "Phlegmatic",
    classicalTerm: "Qalb",
    layer: "Persona",
    summary:
      "Using lightness, wit, and charm to connect and disarm tension.",
    shadowLeak: "Dodging real pain with humor or slipping into The Poor Me.",
    counterWeapon: "The Nunchaku",
    counterMove: "Fluid Boundary — Drop the joke and name what you actually feel.",
    color: "#3B82F6",
  },
  everyman: {
    id: "everyman",
    name: "The Everyman",
    subtitle: "The Realist",
    image: "/archetypes/everyman.jpg",
    drive: "Connect to Others",
    elementKey: "phlegmatic",
    element: "Water",
    temperament: "Phlegmatic",
    classicalTerm: "Qalb",
    layer: "Ego",
    summary:
      "Finding grounded belonging and equality without needing special status.",
    shadowLeak: "Emotional engulfment—blending in at the cost of your own voice.",
    counterWeapon: "The Nunchaku",
    counterMove: "Fluid Boundary — Stay connected without abandoning your own truth.",
    color: "#3B82F6",
  },
  lover: {
    id: "lover",
    name: "The Lover",
    subtitle: "The Romantic",
    image: "/archetypes/lover.jpg",
    drive: "Connect to Others",
    elementKey: "phlegmatic",
    element: "Water",
    temperament: "Phlegmatic",
    classicalTerm: "Qalb",
    layer: "Soul",
    summary:
      "Sovereign intimacy and open-hearted flow (Qalb) without losing boundaries.",
    shadowLeak: "Integrated devotion, empathy, and sovereign presence.",
    counterWeapon: "The Nunchaku",
    counterMove: "Open Flow — Love deeply while remaining rooted in yourself.",
    color: "#3B82F6",
  },

  // EARTH (Melancholic / Nafs) — Provide Structure
  caregiver: {
    id: "caregiver",
    name: "The Caregiver",
    subtitle: "The Protector",
    image: "/archetypes/caregiver.jpg",
    drive: "Provide Structure",
    elementKey: "melancholic",
    element: "Earth",
    temperament: "Melancholic",
    classicalTerm: "Nafs",
    layer: "Persona",
    summary:
      "Showing up through service, protection, and generosity.",
    shadowLeak: "Rigid martyrdom or withdrawing into The Aloof when unappreciated.",
    counterWeapon: "The Katana",
    counterMove: "Decisive Cut — Serve cleanly without rescuing or keeping score.",
    color: "#10B981",
  },
  ruler: {
    id: "ruler",
    name: "The Ruler",
    subtitle: "The Sovereign",
    image: "/archetypes/ruler.jpg",
    drive: "Provide Structure",
    elementKey: "melancholic",
    element: "Earth",
    temperament: "Melancholic",
    classicalTerm: "Nafs",
    layer: "Ego",
    summary:
      "Taking responsibility, establishing order, and building stable systems.",
    shadowLeak: "Over-controlling details and isolating behind rigid standards.",
    counterWeapon: "The Katana",
    counterMove: "Decisive Cut — Own your structure without micromanaging others.",
    color: "#10B981",
  },
  creator: {
    id: "creator",
    name: "The Creator",
    subtitle: "The Artist",
    image: "/archetypes/creator.jpg",
    drive: "Provide Structure",
    elementKey: "melancholic",
    element: "Earth",
    temperament: "Melancholic",
    classicalTerm: "Nafs",
    layer: "Soul",
    summary:
      "Grounded manifestation—channeling enduring vision into tangible form.",
    shadowLeak: "Integrated craftsmanship, stewardship, and enduring creation.",
    counterWeapon: "The Katana",
    counterMove: "Embodied Craft — Shape vision into durable, tangible reality.",
    color: "#10B981",
  },
};

export const ARCHETYPE_LIST: ArchetypeDefinition[] = Object.values(ARCHETYPES);

const LOOKUP_TABLE: Record<ElementKey, Record<DevelopmentalLayer, ArchetypeId>> = {
  choleric: { Persona: "hero", Ego: "outlaw", Soul: "magician" },
  sanguine: { Persona: "explorer", Ego: "innocent", Soul: "sage" },
  phlegmatic: { Persona: "jester", Ego: "everyman", Soul: "lover" },
  melancholic: { Persona: "caregiver", Ego: "ruler", Soul: "creator" },
};

export const ELEMENT_NAME_TO_KEY: Record<ElementName, ElementKey> = {
  Fire: "choleric",
  Air: "sanguine",
  Water: "phlegmatic",
  Earth: "melancholic",
};

export const ELEMENT_KEY_TO_NAME: Record<ElementKey, ElementName> = {
  choleric: "Fire",
  sanguine: "Air",
  phlegmatic: "Water",
  melancholic: "Earth",
};

export function lookupArchetype(
  element: ElementKey | ElementName,
  layer: DevelopmentalLayer
): ArchetypeDefinition {
  const key: ElementKey =
    element in ELEMENT_NAME_TO_KEY
      ? ELEMENT_NAME_TO_KEY[element as ElementName]
      : (element as ElementKey);
  return ARCHETYPES[LOOKUP_TABLE[key][layer]];
}

export function getNorthStarArchetype(
  elementKey: ElementKey,
  options?: { fireAirPolarity?: boolean }
): ArchetypeDefinition {
  // Special Synthesis Rule (Fire + Air Polarity):
  // Oscillating between Innocent denial and detached manipulation -> The Magician
  if (options?.fireAirPolarity) {
    return ARCHETYPES.magician;
  }
  return ARCHETYPES[LOOKUP_TABLE[elementKey].Soul];
}

export function getDominantElementKey(balance: TemperamentBalance): ElementKey {
  const entries: [ElementKey, number][] = [
    ["choleric", balance.choleric ?? 25],
    ["sanguine", balance.sanguine ?? 25],
    ["phlegmatic", balance.phlegmatic ?? 25],
    ["melancholic", balance.melancholic ?? 25],
  ];
  entries.sort((a, b) => b[1] - a[1]);
  return entries[0][0];
}

export interface ArchetypeHorizonState {
  current: ArchetypeDefinition;
  northStar: ArchetypeDefinition;
  layer: DevelopmentalLayer;
  maturationProgress: number; // 0..100 toward Soul / I'tidal
  fireAirPolarity: boolean;
  itidalDistance: number; // 0 = perfect 25/25/25/25
}

/**
 * Deterministic calculation combining:
 * 1. Rolling 7-day diagnostic tag frequencies (when available)
 * 2. Completed practice maturation progress
 * 3. Current Temperament Wheel balance + Fire/Air polarity check
 */
export function computeArchetypalHorizon(
  profile: PsychospiritualProfile,
  completedPracticeCount = 0
): ArchetypeHorizonState {
  const now = Date.now();
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  const recentTags = (profile.archetypeHistory ?? []).filter(
    (entry) => now - new Date(entry.date).getTime() <= sevenDaysMs
  );

  let elementKey = getDominantElementKey(profile.temperamentBalance);
  let layer: DevelopmentalLayer = profile.baselineLayer ?? "Persona";

  if (recentTags.length > 0) {
    const elemCounts: Record<ElementKey, number> = {
      choleric: 0,
      sanguine: 0,
      phlegmatic: 0,
      melancholic: 0,
    };
    const layerCounts: Record<DevelopmentalLayer, number> = {
      Persona: 0,
      Ego: 0,
      Soul: 0,
    };

    for (const tag of recentTags) {
      const k = ELEMENT_NAME_TO_KEY[tag.element] ?? elementKey;
      elemCounts[k] += 1;
      layerCounts[tag.developmentalLayer] += 1;
    }

    elementKey = (Object.entries(elemCounts).sort((a, b) => b[1] - a[1])[0][0]) as ElementKey;
    layer = (Object.entries(layerCounts).sort((a, b) => b[1] - a[1])[0][0]) as DevelopmentalLayer;
  }

  // Practice completions gradually shift indicator from Persona -> Ego -> Soul
  const baseProgress =
    layer === "Soul" ? 85 : layer === "Ego" ? 50 : 18;
  const maturationProgress = Math.min(
    100,
    Math.max(10, baseProgress + completedPracticeCount * 5)
  );

  // If practices push maturation past thresholds without recent tags overriding
  let effectiveLayer: DevelopmentalLayer = layer;
  if (recentTags.length === 0) {
    if (maturationProgress >= 80) effectiveLayer = "Soul";
    else if (maturationProgress >= 45) effectiveLayer = "Ego";
    else effectiveLayer = "Persona";
  }

  // Special Synthesis Rule (Fire + Air Polarity):
  const fire = profile.temperamentBalance.choleric ?? 25;
  const air = profile.temperamentBalance.sanguine ?? 25;
  const shadowFire = profile.shadowBalance?.choleric ?? 10;
  const shadowAir = profile.shadowBalance?.sanguine ?? 10;
  const hasPolarityInTags = recentTags.some(
    (t) =>
      t.shadowLeak.toLowerCase().includes("denial") ||
      t.shadowLeak.toLowerCase().includes("manipulation")
  );
  const fireAirPolarity =
    hasPolarityInTags ||
    (fire >= 28 && air >= 28 && shadowFire >= 15 && shadowAir >= 15);

  const current = lookupArchetype(elementKey, effectiveLayer);
  const northStar = getNorthStarArchetype(elementKey, { fireAirPolarity });

  const itidalDistance = Math.round(
    (Math.abs((profile.temperamentBalance.sanguine ?? 25) - 25) +
      Math.abs((profile.temperamentBalance.choleric ?? 25) - 25) +
      Math.abs((profile.temperamentBalance.phlegmatic ?? 25) - 25) +
      Math.abs((profile.temperamentBalance.melancholic ?? 25) - 25)) /
      2
  );

  return {
    current,
    northStar,
    layer: effectiveLayer,
    maturationProgress,
    fireAirPolarity,
    itidalDistance,
  };
}

/**
 * 4 Baseline Scenario Questions for Onboarding & /settings Calibration
 * Maps responses to both dominant Element/Drive and starting Layer (Persona / Ego / Soul).
 */
export interface BaselineQuestionOption {
  id: string;
  label: string;
  elementKey: ElementKey;
  layer: DevelopmentalLayer;
}

export interface BaselineQuestion {
  id: string;
  prompt: string;
  options: BaselineQuestionOption[];
}

export const BASELINE_CALIBRATION_QUESTIONS: BaselineQuestion[] = [
  {
    id: "pressure",
    prompt: "When a high-stakes plan suddenly hits a wall, what is your first reflex?",
    options: [
      {
        id: "fire_persona",
        label: "Push harder and prove I can force a breakthrough.",
        elementKey: "choleric",
        layer: "Persona",
      },
      {
        id: "air_persona",
        label: "Pivot to a fresh angle so I don't feel trapped.",
        elementKey: "sanguine",
        layer: "Persona",
      },
      {
        id: "water_persona",
        label: "Crack a joke or smooth the mood so nobody feels the tension.",
        elementKey: "phlegmatic",
        layer: "Persona",
      },
      {
        id: "earth_persona",
        label: "Take on everyone else's workload to keep things from collapsing.",
        elementKey: "melancholic",
        layer: "Persona",
      },
    ],
  },
  {
    id: "truth",
    prompt: "In a difficult conversation, where do you usually stand?",
    options: [
      {
        id: "fire_ego",
        label: "I challenge the unspoken rules and demand honesty.",
        elementKey: "choleric",
        layer: "Ego",
      },
      {
        id: "air_ego",
        label: "I try to stay hopeful and assume everyone means well.",
        elementKey: "sanguine",
        layer: "Ego",
      },
      {
        id: "water_ego",
        label: "I listen so everyone feels equal and heard, even if I hold back.",
        elementKey: "phlegmatic",
        layer: "Ego",
      },
      {
        id: "earth_ego",
        label: "I lay down clear structure and take responsibility for the outcome.",
        elementKey: "melancholic",
        layer: "Ego",
      },
    ],
  },
  {
    id: "maturity",
    prompt: "When you are at your absolute clearest and most grounded, how do you move?",
    options: [
      {
        id: "fire_soul",
        label: "I shift the room cleanly without raising my voice or forcing anyone.",
        elementKey: "choleric",
        layer: "Soul",
      },
      {
        id: "air_soul",
        label: "I see the whole pattern without illusion or harsh judgment.",
        elementKey: "sanguine",
        layer: "Soul",
      },
      {
        id: "water_soul",
        label: "I stay open-hearted and deeply present while keeping firm boundaries.",
        elementKey: "phlegmatic",
        layer: "Soul",
      },
      {
        id: "earth_soul",
        label: "I channel enduring vision into something tangible and built to last.",
        elementKey: "melancholic",
        layer: "Soul",
      },
    ],
  },
  {
    id: "leak",
    prompt: "Which quiet energy leak shows up most when you're exhausted?",
    options: [
      {
        id: "fire_leak",
        label: "Impatience, over-functioning, or trying to control outcomes.",
        elementKey: "choleric",
        layer: "Persona",
      },
      {
        id: "air_leak",
        label: "Overthinking, endless questioning, or avoiding uncomfortable truths.",
        elementKey: "sanguine",
        layer: "Persona",
      },
      {
        id: "water_leak",
        label: "Absorbing others' emotions until I lose track of my own needs.",
        elementKey: "phlegmatic",
        layer: "Persona",
      },
      {
        id: "earth_leak",
        label: "Rigid perfectionism, silent martyrdom, or pulling away into isolation.",
        elementKey: "melancholic",
        layer: "Persona",
      },
    ],
  },
];

export function scoreBaselineCalibration(
  answers: Record<string, BaselineQuestionOption>
): {
  temperamentBalance: TemperamentBalance;
  baselineLayer: DevelopmentalLayer;
  startingArchetype: ArchetypeDefinition;
} {
  const elemScores: Record<ElementKey, number> = {
    choleric: 15,
    sanguine: 15,
    phlegmatic: 15,
    melancholic: 15,
  };
  const layerCounts: Record<DevelopmentalLayer, number> = {
    Persona: 0,
    Ego: 0,
    Soul: 0,
  };

  Object.values(answers).forEach((opt) => {
    elemScores[opt.elementKey] += 10;
    layerCounts[opt.layer] += 1;
  });

  const total =
    elemScores.choleric +
    elemScores.sanguine +
    elemScores.phlegmatic +
    elemScores.melancholic;

  const sanguine = Math.round((elemScores.sanguine / total) * 100);
  const choleric = Math.round((elemScores.choleric / total) * 100);
  const melancholic = Math.round((elemScores.melancholic / total) * 100);
  const phlegmatic = 100 - sanguine - choleric - melancholic;

  const temperamentBalance: TemperamentBalance = {
    sanguine,
    choleric,
    melancholic,
    phlegmatic,
  };

  const baselineLayer = (Object.entries(layerCounts).sort(
    (a, b) => b[1] - a[1]
  )[0][0]) as DevelopmentalLayer;

  const dominantKey = getDominantElementKey(temperamentBalance);
  const startingArchetype = lookupArchetype(dominantKey, baselineLayer);

  return {
    temperamentBalance,
    baselineLayer,
    startingArchetype,
  };
}
