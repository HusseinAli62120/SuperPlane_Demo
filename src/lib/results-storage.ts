import type { TypingMetrics } from "@/lib/typing";
import {
  MODE_OPTIONS,
  type Difficulty,
  type TestMode,
  type TestOption,
} from "@/lib/words";

export const LAST_RESULT_STORAGE_KEY = "typerush-last-result";
export const PENDING_TEST_START_KEY = "typerush-pending-test-start";
const RESULTS_CHANGE_EVENT = "typerush-results-change";

export type StoredTypingResult = {
  mode: TestMode;
  option: TestOption;
  difficulty: Difficulty;
  elapsedMs: number;
  metrics: TypingMetrics;
  words: string[];
};

export type PendingTestStart =
  | {
      type: "repeat";
      mode: TestMode;
      option: TestOption;
      difficulty: Difficulty;
      words: string[];
    }
  | {
      type: "new";
      mode: TestMode;
      option: TestOption;
      difficulty: Difficulty;
      previousFirstWord?: string;
    };

function isFiniteNonNegative(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isTestMode(value: unknown): value is TestMode {
  return value === "time" || value === "words";
}

function isTestOption(value: unknown): value is TestOption {
  return (
    typeof value === "number" &&
    (MODE_OPTIONS as readonly number[]).includes(value)
  );
}

function isDifficulty(value: unknown): value is Difficulty {
  return value === "normal" || value === "hard";
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) => typeof item === "string" && item.length > 0)
  );
}

function isTypingMetrics(value: unknown): value is TypingMetrics {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    isFiniteNonNegative(candidate.correctChars) &&
    isFiniteNonNegative(candidate.incorrectChars) &&
    isFiniteNonNegative(candidate.extraChars) &&
    isFiniteNonNegative(candidate.missedChars) &&
    isFiniteNonNegative(candidate.totalTypedChars) &&
    isFiniteNonNegative(candidate.completedWords) &&
    isFiniteNonNegative(candidate.wpm) &&
    isFiniteNonNegative(candidate.rawWpm) &&
    isFiniteNonNegative(candidate.accuracy)
  );
}

function isStoredTypingResult(value: unknown): value is StoredTypingResult {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    isTestMode(candidate.mode) &&
    isTestOption(candidate.option) &&
    isDifficulty(candidate.difficulty) &&
    isFiniteNonNegative(candidate.elapsedMs) &&
    isTypingMetrics(candidate.metrics) &&
    isStringArray(candidate.words)
  );
}

function isPendingTestStart(value: unknown): value is PendingTestStart {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  if (
    !isTestMode(candidate.mode) ||
    !isTestOption(candidate.option) ||
    !isDifficulty(candidate.difficulty)
  ) {
    return false;
  }

  if (candidate.type === "repeat") {
    return isStringArray(candidate.words);
  }

  if (candidate.type === "new") {
    return (
      candidate.previousFirstWord === undefined ||
      typeof candidate.previousFirstWord === "string"
    );
  }

  return false;
}

let cachedRawResult: string | null = null;
let cachedParsedResult: StoredTypingResult | null = null;

function parseLastResult(raw: string | null): StoredTypingResult | null {
  if (!raw) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    return isStoredTypingResult(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveLastResult(result: StoredTypingResult): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const serialized = JSON.stringify(result);
    window.sessionStorage.setItem(LAST_RESULT_STORAGE_KEY, serialized);
    cachedRawResult = serialized;
    cachedParsedResult = result;
    window.dispatchEvent(new Event(RESULTS_CHANGE_EVENT));
  } catch {
    // Ignore storage errors (e.g. quota exceeded or private browsing).
  }
}

export function readLastResult(): StoredTypingResult | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(LAST_RESULT_STORAGE_KEY);
    if (raw !== cachedRawResult) {
      cachedRawResult = raw;
      cachedParsedResult = parseLastResult(raw);
    }
    return cachedParsedResult;
  } catch {
    return null;
  }
}

export function getLastResultSnapshot(): StoredTypingResult | null {
  return readLastResult();
}

export function getLastResultServerSnapshot(): undefined {
  return undefined;
}

export function subscribeLastResult(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === LAST_RESULT_STORAGE_KEY || event.key === null) {
      callback();
    }
  };

  window.addEventListener(RESULTS_CHANGE_EVENT, callback);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(RESULTS_CHANGE_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

export function savePendingTestStart(action: PendingTestStart): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(
      PENDING_TEST_START_KEY,
      JSON.stringify(action),
    );
  } catch {
    // Ignore storage errors.
  }
}

export function consumePendingTestStart(): PendingTestStart | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(PENDING_TEST_START_KEY);
    if (!raw) {
      return null;
    }

    window.sessionStorage.removeItem(PENDING_TEST_START_KEY);
    const parsed: unknown = JSON.parse(raw);
    return isPendingTestStart(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function formatRunConfig(
  mode: TestMode,
  option: TestOption,
  difficulty: Difficulty,
): string {
  const modeLabel = mode === "time" ? `Time · ${option}s` : `Words · ${option}`;
  const difficultyLabel = difficulty === "hard" ? "Hard" : "Normal";
  return `${modeLabel} · ${difficultyLabel}`;
}
