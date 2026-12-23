export type TestMode = "time" | "words";
export type Difficulty = "normal" | "hard";

export const MODE_OPTIONS = [15, 30, 60, 120, 300] as const;
export type TestOption = (typeof MODE_OPTIONS)[number];

export const DEFAULT_MODE: TestMode = "time";
export const DEFAULT_OPTION: TestOption = 30;
export const DEFAULT_DIFFICULTY: Difficulty = "normal";

export const TIME_MODE_INITIAL_WORDS = 300;
export const TIME_MODE_EXTEND_THRESHOLD = 40;
export const TIME_MODE_EXTEND_BATCH = 60;

// Common everyday English words, strictly 2 to 5 letters.
export const NORMAL_WORDS: readonly string[] = [
  "the", "and", "for", "are", "but", "not", "you", "all", "can", "her",
  "was", "one", "our", "out", "day", "get", "has", "him", "his", "how",
  "man", "new", "now", "old", "see", "two", "way", "who", "boy", "did",
  "its", "let", "put", "say", "she", "too", "use", "to", "of", "in",
  "is", "it", "on", "at", "by", "we", "or", "be", "as", "an",
  "do", "go", "if", "me", "my", "no", "so", "up", "us", "am",
  "he", "time", "very", "when", "come", "here", "just", "like", "long", "make",
  "many", "more", "only", "over", "such", "take", "than", "them", "well", "were",
  "what", "with", "work", "year", "your", "also", "back", "call", "even", "find",
  "from", "give", "good", "have", "into", "keep", "know", "last", "life", "look",
  "most", "move", "much", "must", "name", "need", "next", "part", "play", "same",
  "seem", "show", "some", "tell", "that", "then", "they", "this", "turn", "want",
  "will", "word", "able", "away", "best", "body", "book", "both", "care", "case",
  "city", "cool", "dark", "data", "deep", "done", "door", "down", "draw", "each",
  "easy", "else", "ever", "face", "fact", "fall", "farm", "fast", "feel", "feet",
  "fill", "fine", "fire", "fish", "five", "flat", "flow", "food", "foot", "form",
  "four", "free", "full", "game", "girl", "glad", "goal", "gold", "grow", "hair",
  "half", "hand", "hard", "head", "hear", "heat", "help", "high", "hold", "home",
  "hope", "hour", "idea", "join", "jump", "kind", "king", "lake", "land", "late",
  "lead", "left", "less", "line", "list", "live", "load", "lost", "love", "main",
  "mark", "meal", "mean", "meet", "mile", "mind", "mine", "miss", "moon", "near",
  "news", "nice", "note", "open", "page", "pair", "park", "pass", "past", "path",
  "pick", "plan", "pool", "port", "post", "pull", "push", "rain", "read", "real",
  "rest", "rich", "ride", "ring", "rise", "road", "rock", "role", "room", "rule",
  "safe", "sale", "salt", "sand", "save", "seat", "seed", "self", "sell", "send",
  "ship", "shoe", "shop", "side", "sign", "sing", "size", "skin", "slow", "snow",
  "soft", "song", "soon", "sort", "spot", "star", "stay", "step", "stop", "sure",
  "talk", "team", "test", "text", "thin", "till", "tone", "town", "tree",
  "trip", "true", "type", "unit", "used", "view", "wait", "walk", "wall", "warm",
  "wash", "wave", "week", "west", "wide", "wife", "wild", "wind", "wish", "wood",
  "about", "above", "after", "again", "along", "among", "apple", "beach", "begin", "below",
  "black", "board", "brain", "bread", "break", "bring", "brown", "build", "carry", "catch",
  "cause", "chair", "cheap", "check", "child", "class", "clean", "clear", "climb", "clock",
  "close", "cloud", "color", "could", "count", "cover", "cross", "crowd", "dance", "dream",
  "dress", "drink", "drive", "early", "earth", "eight", "empty", "enjoy", "enter", "equal",
  "every", "field", "fight", "final", "first", "floor", "focus", "found", "fresh", "front",
  "fruit", "funny", "glass", "grass", "great", "green", "group", "guess", "happy", "heart",
  "heavy", "hello", "horse", "hotel", "house", "human", "hurry", "image", "large", "laugh",
  "learn", "leave", "level", "light", "local", "lunch", "magic", "march", "match", "maybe",
  "metal", "might", "money", "month", "mouse", "mouth", "movie", "music", "never", "night",
  "noise", "north", "novel", "nurse", "ocean", "offer", "often", "order", "other", "paint",
  "paper", "party", "peace", "phone", "photo", "piano", "piece", "place", "plain", "plane",
  "plant", "plate", "point", "power", "press", "price", "print", "proud", "quick", "quiet",
  "quite", "radio", "raise", "reach", "ready", "right", "river", "round", "scale", "scene",
  "score", "sense", "serve", "seven", "shade", "shape", "share", "sharp", "sheet", "shelf",
  "shine", "shirt", "short", "shown", "sight", "since", "sleep", "slice", "slide", "small",
  "smart", "smile", "smoke", "solid", "sound", "south", "space", "speak", "speed", "spend",
  "sport", "stage", "stand", "start", "state", "steam", "steel", "stick", "still", "stone",
  "store", "story", "study", "style", "sugar", "sweet", "table", "taste", "teach", "thank",
  "their", "there", "these", "thick", "thing", "think", "third", "those", "three", "throw",
  "tight", "today", "topic", "total", "touch", "tough", "tower", "track", "trade", "train",
  "treat", "truck", "trust", "truth", "twice", "under", "until", "upper", "usual", "value",
  "video", "visit", "voice", "watch", "water", "wheel", "where", "which", "while", "white",
  "whole", "whose", "woman", "world", "worry", "worth", "would", "write", "wrong", "young",
];

// Advanced and longer English words, strictly 4 or more letters.
export const HARD_WORDS: readonly string[] = [
  "aberration", "abstract", "accelerate", "accessible", "acclaim", "accommodate",
  "accomplish", "accordion", "accumulate", "accurate", "acknowledge", "acoustic",
  "acquaint", "acquire", "acrimony", "acronym", "activate", "adjacent",
  "adjudicate", "admonish", "advantage", "adversary", "advocate", "aesthetic",
  "affluent", "aggregate", "algorithm", "allegory", "alleviate", "allocate",
  "alteration", "altruism", "ambiguous", "ambitious", "ameliorate", "amplify",
  "analogous", "analysis", "anchor", "anecdote", "anomaly", "anonymous",
  "antagonist", "anticipate", "antithesis", "apathy", "aperture", "apparatus",
  "apparent", "appreciate", "apprehend", "approach", "arbitrary", "archaic",
  "architect", "archive", "arduous", "argument", "arithmetic", "articulate",
  "artifact", "ascertain", "assemble", "assertion", "assiduous", "assimilate",
  "asymmetry", "atmosphere", "atrocious", "attribute", "audacious", "augment",
  "authentic", "authorize", "autonomous", "avalanche", "axiom", "backbone",
  "balance", "ballistic", "bankrupt", "barometer", "barricade", "baseline",
  "benchmark", "benefactor", "benevolent", "bewilder", "bilateral", "biography",
  "blatant", "blizzard", "blueprint", "boundary", "breathtaking", "brevity",
  "brilliance", "bureaucracy", "calculate", "calibrate", "camouflage", "campaign",
  "candidate", "capability", "capacitor", "capricious", "captivate", "catalyst",
  "catastrophe", "category", "catharsis", "cautious", "celestial", "cerebral",
  "certify", "challenge", "champion", "chaotic", "character", "charisma",
  "chronicle", "chronology", "circulate", "circumvent", "clarify", "classical",
  "clandestine", "coalition", "coexistence", "cognitive", "coherent", "coincide",
  "collaborate", "collapse", "collateral", "colleague", "collective", "collision",
  "colloquial", "columnist", "combative", "combine", "comfortable", "commemorate",
  "commence", "commentary", "commercial", "commission", "commitment", "commodity",
  "communicate", "comparable", "compassion", "compatible", "compelling", "compensate",
  "competent", "compile", "complacent", "complement", "complexity", "compliance",
  "component", "comprehend", "compromise", "computation", "concede", "conceive",
  "concentrate", "concentric", "conception", "concession", "conclusive", "concurrent",
  "condemn", "condense", "condition", "conducive", "conference", "confidence",
  "configure", "confine", "confiscate", "confluence", "confront", "conjecture",
  "conscience", "conscious", "consensus", "consequence", "conservative", "consistent",
  "consolidate", "conspicuous", "conspiracy", "constant", "constitute", "constraint",
  "construct", "consult", "contemplate", "contemporary", "contempt", "contention",
  "context", "contiguous", "continental", "contingent", "continuity", "contradict",
  "contribute", "controversy", "convenient", "convention", "converge", "converse",
  "conviction", "cooperate", "coordinate", "corollary", "corporate", "correlate",
  "correspond", "corroborate", "corrosive", "counterpart", "courteous", "credible",
  "criterion", "critique", "crucial", "crux", "cryptic", "crystalline",
  "culminate", "culpable", "cultivate", "cumulative", "curriculum", "cybernetic",
  "cylindrical", "database", "debilitate", "deception", "decipher", "decisive",
  "decompose", "dedicated", "deduction", "deficiency", "definitive", "degenerate",
  "degradation", "deliberate", "delineate", "democracy", "demographic", "demonstrate",
  "denounce", "depiction", "deplete", "deprecate", "derivative", "describe",
  "designation", "desolate", "deteriorate", "determine", "detrimental", "deviate",
  "diagnostic", "diagram", "dialectic", "dichotomy", "differential", "diffraction",
  "diffident", "diligence", "dimension", "diminish", "diplomatic", "discrepancy",
  "discretion", "disjoint", "dismantle", "disparate", "dispatch", "disperse",
  "disposition", "disruptive", "disseminate", "dissent", "dissipate", "dissolve",
  "distinguish", "distortion", "distraction", "distribution", "divergence", "diversify",
  "document", "dominant", "dramatic", "duplication", "dynamic", "eccentric",
  "eclectic", "ecological", "economic", "ecosystem", "efficiency", "elaborate",
  "elasticity", "electromagnetic", "elevate", "eligible", "eloquent", "elusive",
  "emancipate", "embargo", "embellish", "empirical", "emulate", "encapsulate",
  "encompass", "encounter", "encourage", "encryption", "encyclopedia", "endeavor",
  "endorse", "endurance", "energetic", "enigma", "enormous", "enterprise",
  "enthusiasm", "envelope", "environment", "ephemeral", "epicenter", "epidemic",
  "epistemology", "epoch", "equilibrium", "equivalent", "eradicate", "erroneous",
  "escalate", "essential", "establish", "estimate", "ethereal", "evaluate",
  "evaporate", "evidence", "evolution", "exacerbate", "exaggerate", "excavate",
  "exception", "exemplary", "exhaustive", "exhilarate", "existence", "exorbitant",
  "expedition", "experiment", "explicit", "exploitation", "exponential", "exquisite",
  "extensive", "extrapolate", "extraordinary", "fabricate", "facilitate", "fallacy",
  "fascinate", "feasible", "federation", "feedback", "fictitious", "fluctuate",
  "foreground", "foreshadow", "formidable", "formulate", "fortitude", "foundation",
  "fragment", "framework", "frequency", "friction", "frivolous", "frontier",
  "functional", "fundamental", "galvanize", "generate", "generous", "genetics",
  "geometric", "glyph", "gradient", "grandiose", "gravitate", "guarantee",
  "guideline", "hallucinate", "harmonious", "hazard", "hegemony", "hemisphere",
  "hereditary", "heuristic", "hierarchy", "hilarious", "holographic", "homogeneous",
  "horizontal", "hospitality", "hostility", "hurricane", "hydraulic", "hydrology",
  "hyperbole", "hypothesis", "hysterical", "ideology", "idiosyncratic", "ignominious",
  "illuminate", "illustrate", "imagination", "imminent", "immutable", "impartial",
  "impeccable", "imperative", "implication", "impossible", "impression", "impromptu",
  "inaccurate", "inadequate", "inadvertent", "incentive", "incidence", "inclusive",
  "incompatible", "incongruous", "incorporate", "increment", "indefinitely", "independent",
  "indispensable", "individual", "induction", "inevitable", "inexorable", "inference",
  "infinite", "inflation", "influential", "infrastructure", "ingenious", "inherent",
  "inhibition", "initiative", "innovation", "inquisitive", "inscrutable", "insightful",
  "insinuate", "inspiration", "instability", "institution", "instruction", "instrument",
  "intangible", "integrate", "integrity", "intellectual", "intelligence", "intelligible",
  "intensity", "interactive", "intercept", "interchange", "interface", "interference",
  "intermediate", "intermittent", "internalize", "international", "interpret", "interrogate",
  "interrupt", "intersection", "interval", "intervention", "intimidate", "intricate",
  "intrinsic", "introspection", "intuition", "invalidate", "invariant", "inventory",
  "investigate", "invincible", "invocation", "irrefutable", "irregular", "irrelevant",
  "irreversible", "isolation", "isomorphic", "itinerary", "jeopardize", "juxtapose",
  "kaleidoscope", "kinetic", "knowledge", "labyrinth", "landscape", "language",
  "latitude", "legislation", "legitimate", "leverage", "liability", "liberation",
  "likelihood", "limitation", "linguistic", "litigation", "logarithm", "logistics",
  "longitude", "lucrative", "luminous", "lynx", "machinery", "magnitude",
  "magnificent", "maintenance", "malevolent", "malleable", "manifest", "manipulate",
  "manuscript", "marginal", "marvelous", "masquerade", "materialism", "mathematics",
  "mechanism", "mediocre", "melancholy", "memorize", "mentorship", "mercenary",
  "metaphor", "meticulous", "methodology", "microscope", "migration", "millennium",
  "miniature", "minimize", "misconception", "mitigate", "mnemonic", "modification",
  "modulation", "momentum", "monolith", "monopoly", "monotonous", "morphology",
  "motivation", "multilateral", "multitude", "municipal", "myriad", "mysterious",
  "narrative", "navigation", "necessity", "negligible", "negotiate", "neighborhood",
  "network", "neutralize", "newsletter", "nomenclature", "nonchalant", "nostalgia",
  "noteworthy", "notification", "notorious", "nuance", "numerical", "obedient",
  "objective", "obligation", "oblique", "obliterate", "obscure", "observation",
  "obsolete", "obstacle", "obstinate", "occurrence", "oligarchy", "ominous",
  "omnipresent", "operation", "opportunity", "opposition", "optimistic", "optimization",
  "orchestrate", "ordinance", "organization", "orientation", "originate", "oscillate",
  "ostentatious", "outweigh", "overcome", "overwhelming", "oxymoron", "paradigm",
  "paradox", "parallel", "parameter", "paraphrase", "parliament", "particular",
  "partition", "passionate", "patriarch", "peculiar", "pedagogical", "pedestrian",
  "pendulum", "penetration", "perceptible", "perception", "perennial", "performance",
  "perimeter", "peripheral", "permanent", "permeable", "permissible", "perpendicular",
  "perpetuate", "perplexed", "perseverance", "persistent", "perspective", "persuasive",
  "pertinent", "pessimistic", "phenomenon", "philosophy", "phosphorus", "photographic",
  "picturesque", "pilgrimage", "pioneering", "plagiarism", "plausible", "plentiful",
  "polarize", "polyglot", "polynomial", "portfolio", "possessive", "possibility",
  "posterior", "potential", "pragmatic", "precarious", "precedence", "precision",
  "precursor", "predator", "predecessor", "prediction", "predominant", "preeminent",
  "preference", "prejudice", "preliminary", "premature", "preposition", "prerequisite",
  "prescribe", "presentation", "preservation", "prestigious", "presumption", "prevalent",
  "preventive", "primitive", "principal", "principle", "prioritize", "privilege",
  "probability", "procedure", "proclaim", "procrastinate", "prodigious", "productive",
  "proficiency", "profound", "progression", "prohibit", "projection", "proliferate",
  "prominent", "pronounce", "propaganda", "propensity", "proportion", "proposition",
  "proprietary", "prosecute", "prospect", "prosperity", "protagonist", "protocol",
  "prototype", "provocative", "proximity", "pseudonym", "psychology", "publication",
  "punctual", "qualitative", "quantify", "quantitative", "quarantine", "quash",
  "questionnaire", "quixotic", "quotient", "radiation", "radiance", "ramification",
  "randomness", "rationalize", "reassurance", "rebellion", "recalibrate", "reciprocal",
  "recognition", "reconcile", "reconstruct", "recreation", "rectangle", "rectify",
  "recurrence", "recursive", "redemption", "redundant", "refinement", "reflection",
  "refraction", "refurbish", "regeneration", "regression", "regularize", "regulation",
  "rehabilitate", "reimburse", "reinforce", "reiterate", "rejuvenate", "relativity",
  "relentless", "relevance", "reliable", "reluctant", "remarkable", "reminiscent",
  "renaissance", "renewable", "repetition", "replenish", "repository", "reprehensible",
  "representative", "reproduce", "reputation", "requirement", "resemblance", "reservation",
  "reservoir", "residence", "resilience", "resistance", "resolution", "resonance",
  "resourceful", "respective", "respiratory", "responsive", "restoration", "restriction",
  "retaliate", "retention", "retrospect", "revelation", "reverberate", "revolution",
  "rhetoric", "rhombus", "rigorous", "rudimentary", "sabotage", "sacred",
  "salient", "sanctuary", "sarcasm", "satellite", "satisfactory", "scaffolding",
  "scenario", "skeptical", "schematic", "scholarship", "scientific", "scrutinize",
  "secondary", "sedentary", "segmentation", "semicolon", "sensational", "sensitivity",
  "sequence", "serendipity", "serialize", "significance", "similarity", "simplification",
  "simultaneous", "sincerity", "singularity", "skeleton", "solicitous", "solidarity",
  "sophisticated", "sovereignty", "spacious", "speculate", "spherical", "spontaneous",
  "stabilize", "stagnation", "standalone", "standardize", "stationary", "statistical",
  "stereotype", "stimulate", "stipulation", "stochastic", "strategic", "stratosphere",
  "streamline", "stringent", "structure", "subordinate", "subsequent", "subsidiary",
  "substantial", "substantiate", "substitute", "subterranean", "subtlety", "succession",
  "sufficient", "superficial", "superfluous", "superiority", "supernatural", "supplant",
  "supplement", "suppress", "surveillance", "susceptible", "sustainable", "syllable",
  "symbiotic", "symbolic", "symmetry", "sympathetic", "symposium", "synchronize",
  "syndrome", "synonym", "synopsis", "synthesis", "systematic", "tangible",
  "technical", "technique", "technology", "telegraph", "temperament", "temperature",
  "temporary", "tenacious", "tendency", "tentative", "terminology", "terrestrial",
  "territory", "testimony", "theorem", "theoretical", "therapeutic", "threshold",
  "tolerance", "topography", "trajectory", "tranquil", "transaction", "transcend",
  "transcript", "transform", "transition", "translucent", "transmission", "transparent",
  "treacherous", "tremendous", "triangulation", "tributary", "ubiquitous", "ulterior",
  "ultimately", "unanimous", "uncertainty", "underestimate", "undermine", "undertake",
  "unequivocal", "unforeseen", "unify", "universal", "unprecedented", "unpredictable",
  "upheaval", "utilitarian", "validation", "variable", "variation", "velocity",
  "venerable", "ventilation", "veracity", "verification", "versatile", "vertical",
  "vibrant", "vicinity", "vigilance", "vigorous", "vindicate", "virtual",
  "virtuoso", "visibility", "visionary", "vocabulary", "volatility", "voluntary",
  "vortex", "vulnerable", "warranty", "watershed", "wavelength", "whimsical",
  "wilderness", "withstand", "wonderful", "workshop", "zeal", "zenith",
];

function getFilteredPool(difficulty: Difficulty): string[] {
  const source = difficulty === "normal" ? NORMAL_WORDS : HARD_WORDS;
  const seen = new Set<string>();
  const filtered: string[] = [];

  for (const raw of source) {
    const word = raw.toLowerCase();
    if (!/^[a-z]+$/.test(word) || seen.has(word)) {
      continue;
    }

    const validLength =
      difficulty === "normal"
        ? word.length >= 2 && word.length <= 5
        : word.length >= 4;

    if (validLength) {
      seen.add(word);
      filtered.push(word);
    }
  }

  return filtered;
}

function shuffle<T>(items: T[], randomFn: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(randomFn() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates a word list matching the difficulty length rules without immediate repeats.
 * For counts up to the pool size (well over 300 words), all returned words are unique.
 */
export function generateWords(
  difficulty: Difficulty,
  count: number,
  options?: {
    previousWord?: string;
    randomFn?: () => number;
  },
): string[] {
  const pool = getFilteredPool(difficulty);
  if (pool.length === 0 || count <= 0) {
    return [];
  }

  const randomFn = options?.randomFn ?? Math.random;
  const result: string[] = [];
  let lastWord = options?.previousWord;

  while (result.length < count) {
    const batch = shuffle(pool, randomFn);
    if (batch.length > 1 && lastWord && batch[0] === lastWord) {
      [batch[0], batch[1]] = [batch[1], batch[0]];
    }

    for (const word of batch) {
      if (result.length >= count) {
        break;
      }
      result.push(word);
      lastWord = word;
    }
  }

  return result;
}

/**
 * Returns a deterministic initial word list suitable for SSR/hydration without mismatch.
 */
export function getInitialWords(difficulty: Difficulty, count: number): string[] {
  const seed = difficulty === "normal" ? 20261223 : 88421097;
  return generateWords(difficulty, count, {
    randomFn: createSeededRandom(seed),
  });
}

export function getInitialWordCount(mode: TestMode, option: TestOption): number {
  return mode === "words" ? option : TIME_MODE_INITIAL_WORDS;
}
