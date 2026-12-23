export type TypingMetrics = {
  correctChars: number;
  incorrectChars: number;
  extraChars: number;
  missedChars: number;
  totalTypedChars: number;
  completedWords: number;
  wpm: number;
  rawWpm: number;
  accuracy: number;
};

export const MAX_EXTRA_CHARS = 8;

export function calculateTypingMetrics(params: {
  words: string[];
  typedWords: string[];
  currentWordIndex: number;
  elapsedMs: number;
  isFinished?: boolean;
}): TypingMetrics {
  const { words, typedWords, currentWordIndex, elapsedMs, isFinished = false } =
    params;

  let correctChars = 0;
  let incorrectChars = 0;
  let extraChars = 0;
  let missedChars = 0;
  let completedWords = 0;

  const lastIndex = Math.min(currentWordIndex, words.length - 1);

  for (let w = 0; w <= lastIndex; w += 1) {
    const target = words[w] ?? "";
    const typed = typedWords[w] ?? "";
    const isPastWord = w < currentWordIndex;

    if (isPastWord || (isFinished && typed.length > 0 && w === currentWordIndex)) {
      completedWords += 1;
    }

    const overlap = Math.min(target.length, typed.length);
    for (let i = 0; i < overlap; i += 1) {
      if (typed[i] === target[i]) {
        correctChars += 1;
      } else {
        incorrectChars += 1;
      }
    }

    if (typed.length > target.length) {
      extraChars += typed.length - target.length;
    } else if (isPastWord && typed.length < target.length) {
      missedChars += target.length - typed.length;
    }

    if (isPastWord && typed === target) {
      correctChars += 1;
    }
  }

  const totalTypedChars = correctChars + incorrectChars + extraChars;
  const accuracy =
    totalTypedChars === 0
      ? 100
      : Math.round((correctChars / totalTypedChars) * 100);

  const minutes = elapsedMs / 60000;
  const canComputeLiveWpm = isFinished ? elapsedMs > 0 : elapsedMs >= 250;
  const wpm =
    !canComputeLiveWpm || minutes <= 0
      ? 0
      : Math.max(0, Math.round(correctChars / 5 / minutes));
  const rawWpm =
    !canComputeLiveWpm || minutes <= 0
      ? 0
      : Math.max(0, Math.round(totalTypedChars / 5 / minutes));

  return {
    correctChars,
    incorrectChars,
    extraChars,
    missedChars,
    totalTypedChars,
    completedWords,
    wpm,
    rawWpm,
    accuracy,
  };
}

export function formatSeconds(ms: number): string {
  const seconds = Math.max(0, ms) / 1000;
  return `${seconds.toFixed(1)}s`;
}
