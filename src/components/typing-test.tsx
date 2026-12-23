"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { Clock, Repeat, RotateCcw, Trophy, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  calculateTypingMetrics,
  formatSeconds,
  MAX_EXTRA_CHARS,
} from "@/lib/typing";
import {
  DEFAULT_DIFFICULTY,
  DEFAULT_MODE,
  DEFAULT_OPTION,
  generateWords,
  getInitialWordCount,
  getInitialWords,
  MODE_OPTIONS,
  TIME_MODE_EXTEND_BATCH,
  TIME_MODE_EXTEND_THRESHOLD,
  type Difficulty,
  type TestMode,
  type TestOption,
} from "@/lib/words";
import { cn } from "@/lib/utils";

type TestStatus = "idle" | "running" | "finished";

const DIFFICULTIES: { value: Difficulty; label: string; hint: string }[] = [
  { value: "normal", label: "Normal", hint: "Common 2–5 letter words" },
  { value: "hard", label: "Hard", hint: "Advanced 4+ letter words" },
];

const INITIAL_WORDS = getInitialWords(
  DEFAULT_DIFFICULTY,
  getInitialWordCount(DEFAULT_MODE, DEFAULT_OPTION),
);

function generateFreshWords(
  difficulty: Difficulty,
  count: number,
  previousFirstWord?: string,
): string[] {
  let next = generateWords(difficulty, count);
  if (previousFirstWord && next.length > 1 && next[0] === previousFirstWord) {
    next = generateWords(difficulty, count, { previousWord: previousFirstWord });
  }
  return next;
}

export function TypingTest() {
  const [mode, setMode] = useState<TestMode>(DEFAULT_MODE);
  const [option, setOption] = useState<TestOption>(DEFAULT_OPTION);
  const [difficulty, setDifficulty] = useState<Difficulty>(DEFAULT_DIFFICULTY);
  const [words, setWords] = useState<string[]>(INITIAL_WORDS);
  const [typedWords, setTypedWords] = useState<string[]>([""]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [status, setStatus] = useState<TestStatus>("idle");
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  const modeRef = useRef(mode);
  const optionRef = useRef(option);
  const difficultyRef = useRef(difficulty);
  const wordsRef = useRef(words);
  const typedWordsRef = useRef(typedWords);
  const currentWordIndexRef = useRef(currentWordIndex);
  const statusRef = useRef(status);
  const startTimeRef = useRef<number | null>(null);
  const typingSurfaceRef = useRef<HTMLDivElement>(null);
  const wordsViewportRef = useRef<HTMLDivElement>(null);
  const wordsInnerRef = useRef<HTMLDivElement>(null);
  const activeWordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    modeRef.current = mode;
    optionRef.current = option;
    difficultyRef.current = difficulty;
    wordsRef.current = words;
    typedWordsRef.current = typedWords;
    currentWordIndexRef.current = currentWordIndex;
    statusRef.current = status;
  }, [mode, option, difficulty, words, typedWords, currentWordIndex, status]);

  const focusTypingSurface = useCallback(() => {
    requestAnimationFrame(() => {
      typingSurfaceRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const resetScroll = useCallback(() => {
    if (wordsViewportRef.current) {
      wordsViewportRef.current.scrollTop = 0;
    }
  }, []);

  const resetRunState = useCallback(
    (nextWords: string[], shouldFocus: boolean) => {
      startTimeRef.current = null;
      wordsRef.current = nextWords;
      typedWordsRef.current = [""];
      currentWordIndexRef.current = 0;
      statusRef.current = "idle";

      setWords(nextWords);
      setTypedWords([""]);
      setCurrentWordIndex(0);
      setElapsedMs(0);
      setStatus("idle");
      resetScroll();

      if (shouldFocus) {
        focusTypingSurface();
      }
    },
    [focusTypingSurface, resetScroll],
  );

  const handleReset = useCallback(() => {
    const count = getInitialWordCount(modeRef.current, optionRef.current);
    const nextWords = generateFreshWords(
      difficultyRef.current,
      count,
      wordsRef.current[0],
    );
    resetRunState(nextWords, true);
  }, [resetRunState]);

  const handleRepeat = useCallback(() => {
    resetRunState([...wordsRef.current], true);
  }, [resetRunState]);

  const handleConfigChange = useCallback(
    (nextMode: TestMode, nextOption: TestOption, nextDifficulty: Difficulty) => {
      modeRef.current = nextMode;
      optionRef.current = nextOption;
      difficultyRef.current = nextDifficulty;

      setMode(nextMode);
      setOption(nextOption);
      setDifficulty(nextDifficulty);

      const count = getInitialWordCount(nextMode, nextOption);
      const nextWords = generateFreshWords(
        nextDifficulty,
        count,
        wordsRef.current[0],
      );
      resetRunState(nextWords, true);
    },
    [resetRunState],
  );

  const finishRun = useCallback(() => {
    if (statusRef.current === "finished") {
      return;
    }

    const now = performance.now();
    const rawElapsed =
      startTimeRef.current !== null ? now - startTimeRef.current : 0;
    const finalElapsed =
      modeRef.current === "time"
        ? Math.min(rawElapsed, optionRef.current * 1000)
        : rawElapsed;

    startTimeRef.current = null;
    statusRef.current = "finished";
    setElapsedMs(finalElapsed);
    setStatus("finished");
  }, []);

  const processTypingKey = useCallback(
    (key: string) => {
      if (statusRef.current === "finished") {
        return;
      }

      const currentWords = wordsRef.current;
      const currentIdx = currentWordIndexRef.current;
      const currentTypedList = typedWordsRef.current;
      const currentTyped = currentTypedList[currentIdx] ?? "";

      if (key === "Backspace") {
        if (currentTyped.length > 0) {
          const nextTyped = [...currentTypedList];
          nextTyped[currentIdx] = currentTyped.slice(0, -1);
          typedWordsRef.current = nextTyped;
          setTypedWords(nextTyped);
        } else if (currentIdx > 0) {
          const prevIdx = currentIdx - 1;
          currentWordIndexRef.current = prevIdx;
          setCurrentWordIndex(prevIdx);
        }
        return;
      }

      if (key === " ") {
        if (currentTyped.length === 0) {
          return;
        }

        if (
          modeRef.current === "words" &&
          currentIdx >= currentWords.length - 1
        ) {
          finishRun();
          return;
        }

        const nextIdx = currentIdx + 1;
        let nextWords = currentWords;
        if (
          modeRef.current === "time" &&
          nextIdx >= currentWords.length - TIME_MODE_EXTEND_THRESHOLD
        ) {
          const extraWords = generateWords(
            difficultyRef.current,
            TIME_MODE_EXTEND_BATCH,
            { previousWord: currentWords[currentWords.length - 1] },
          );
          nextWords = [...currentWords, ...extraWords];
          wordsRef.current = nextWords;
          setWords(nextWords);
        }

        const nextTyped = [...currentTypedList];
        if (nextTyped[nextIdx] === undefined) {
          nextTyped[nextIdx] = "";
        }

        typedWordsRef.current = nextTyped;
        currentWordIndexRef.current = nextIdx;
        setTypedWords(nextTyped);
        setCurrentWordIndex(nextIdx);
        return;
      }

      if (key.length !== 1) {
        return;
      }

      const targetWord = currentWords[currentIdx] ?? "";
      if (currentTyped.length >= targetWord.length + MAX_EXTRA_CHARS) {
        return;
      }

      if (statusRef.current === "idle") {
        startTimeRef.current = performance.now();
        statusRef.current = "running";
        setStatus("running");
        setElapsedMs(0);
      }

      const nextWordTyped = currentTyped + key;
      const nextTyped = [...currentTypedList];
      nextTyped[currentIdx] = nextWordTyped;
      typedWordsRef.current = nextTyped;
      setTypedWords(nextTyped);

      if (
        modeRef.current === "words" &&
        currentIdx === currentWords.length - 1 &&
        nextWordTyped === targetWord
      ) {
        finishRun();
      }
    },
    [finishRun],
  );

  // Focus the typing surface on initial mount for immediate typing.
  useEffect(() => {
    focusTypingSurface();
  }, [focusTypingSurface]);

  // Countdown / elapsed timer loop.
  useEffect(() => {
    if (status !== "running") {
      return;
    }

    const limitMs = option * 1000;
    const interval = setInterval(() => {
      if (startTimeRef.current === null) {
        return;
      }

      const nextElapsed = performance.now() - startTimeRef.current;
      if (mode === "time" && nextElapsed >= limitMs) {
        startTimeRef.current = null;
        statusRef.current = "finished";
        setElapsedMs(limitMs);
        setStatus("finished");
        clearInterval(interval);
        return;
      }

      setElapsedMs(nextElapsed);
    }, 100);

    return () => clearInterval(interval);
  }, [status, mode, option]);

  // Page-level Ctrl/Cmd+C (reset) and Ctrl/Cmd+V (repeat) shortcuts,
  // plus convenience capture when typing directly with no control focused.
  useEffect(() => {
    function handleWindowKeyDown(event: KeyboardEvent) {
      const hasPrimaryModifier = event.ctrlKey || event.metaKey;
      const hasOtherModifier = event.altKey || event.shiftKey;
      const isBothCtrlAndMeta = event.ctrlKey && event.metaKey;

      if (hasPrimaryModifier && !hasOtherModifier && !isBothCtrlAndMeta) {
        const lowerKey = event.key.toLowerCase();
        if (lowerKey === "c") {
          event.preventDefault();
          handleReset();
          return;
        }
        if (lowerKey === "v") {
          event.preventDefault();
          handleRepeat();
          return;
        }
      }

      if (hasPrimaryModifier || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (target && typingSurfaceRef.current?.contains(target)) {
        return;
      }

      const isInteractiveElement =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLButtonElement ||
        target instanceof HTMLAnchorElement ||
        target?.isContentEditable ||
        target?.getAttribute("role") === "tab";

      if (
        !isInteractiveElement &&
        statusRef.current !== "finished" &&
        event.key.length === 1 &&
        event.key !== " "
      ) {
        event.preventDefault();
        typingSurfaceRef.current?.focus({ preventScroll: true });
        processTypingKey(event.key);
      }
    }

    window.addEventListener("keydown", handleWindowKeyDown);
    return () => window.removeEventListener("keydown", handleWindowKeyDown);
  }, [handleReset, handleRepeat, processTypingKey]);

  // Keep the active word scrolled comfortably inside the 3-line viewport.
  useEffect(() => {
    const viewport = wordsViewportRef.current;
    const activeWord = activeWordRef.current;
    const inner = wordsInnerRef.current;

    if (!viewport || !activeWord || !inner) {
      return;
    }

    if (currentWordIndex === 0) {
      viewport.scrollTop = 0;
      return;
    }

    const activeTop = activeWord.offsetTop;
    const lineHeight = activeWord.offsetHeight || 40;
    const targetScrollTop = Math.max(0, activeTop - (lineHeight + 8));
    viewport.scrollTop = targetScrollTop;
  }, [currentWordIndex, words]);

  function handleSurfaceKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    if (event.key === "Tab" || event.key === "Escape") {
      return;
    }

    if (statusRef.current === "finished") {
      return;
    }

    if (event.key === "Backspace" || event.key === " " || event.key.length === 1) {
      event.preventDefault();
      processTypingKey(event.key);
    }
  }

  const metrics = useMemo(
    () =>
      calculateTypingMetrics({
        words,
        typedWords,
        currentWordIndex,
        elapsedMs,
        isFinished: status === "finished",
      }),
    [words, typedWords, currentWordIndex, elapsedMs, status],
  );

  const remainingSeconds =
    mode === "time"
      ? Math.max(0, Math.ceil((option * 1000 - elapsedMs) / 1000))
      : 0;
  const wordsProgress =
    status === "finished"
      ? option
      : Math.min(option, currentWordIndex);
  const currentDifficultyMeta = DIFFICULTIES.find(
    (item) => item.value === difficulty,
  );
  const typedTextPreview = `${mode === "time" ? `Time · ${option}s` : `Words · ${option}`} · ${currentDifficultyMeta?.label ?? difficulty}`;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <div className="flex flex-col gap-2 text-center sm:text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Typing test
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Test your speed and accuracy
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Choose a mode, pick a length and difficulty, and start typing to begin
          the timer.
        </p>
      </div>

      {/* Mode, options, and difficulty toolbar */}
      <div
        aria-label="Test configuration"
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card/90 p-3 shadow-sm"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Tabs
            value={mode}
            onValueChange={(value) => {
              const nextMode = value as TestMode;
              if (nextMode !== mode) {
                handleConfigChange(nextMode, option, difficulty);
              }
            }}
          >
            <TabsList aria-label="Typing mode">
              <TabsTrigger value="time" className="px-3">
                <Clock className="size-3.5" aria-hidden="true" />
                Time
              </TabsTrigger>
              <TabsTrigger value="words" className="px-3">
                <Type className="size-3.5" aria-hidden="true" />
                Words
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-border sm:inline-block"
          />

          <div
            role="group"
            aria-label={mode === "time" ? "Duration in seconds" : "Word count"}
            className="flex flex-wrap items-center gap-1 rounded-lg bg-muted p-[3px]"
          >
            {MODE_OPTIONS.map((value) => {
              const selected = option === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  aria-label={
                    mode === "time" ? `${value} seconds` : `${value} words`
                  }
                  onClick={() => handleConfigChange(mode, value, difficulty)}
                  className={cn(
                    "inline-flex h-7 min-w-10 items-center justify-center rounded-md px-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                    selected
                      ? "bg-background text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {mode === "time" ? `${value}s` : value}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Difficulty"
            className="flex items-center gap-1 rounded-lg bg-muted p-[3px]"
          >
            {DIFFICULTIES.map((item) => {
              const selected = difficulty === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={selected}
                  title={item.hint}
                  aria-label={`${item.label} difficulty (${item.hint})`}
                  onClick={() => handleConfigChange(mode, option, item.value)}
                  className={cn(
                    "inline-flex h-7 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                    selected
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live metrics + quick actions */}
      <div className="flex flex-wrap items-end justify-between gap-4 px-1">
        <div className="flex flex-wrap items-baseline gap-8">
          <div className="flex flex-col">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {mode === "time" ? "Time left" : "Words"}
            </span>
            <span
              data-testid="primary-metric"
              className="font-mono text-3xl font-bold tabular-nums text-primary sm:text-4xl"
            >
              {mode === "time"
                ? `${remainingSeconds}s`
                : `${wordsProgress}/${option}`}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              WPM
            </span>
            <span
              data-testid="live-wpm"
              className="font-mono text-3xl font-bold tabular-nums text-foreground sm:text-4xl"
            >
              {metrics.wpm}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Accuracy
            </span>
            <span
              data-testid="live-accuracy"
              className="font-mono text-3xl font-bold tabular-nums text-foreground sm:text-4xl"
            >
              {metrics.accuracy}%
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              onClick={handleReset}
              aria-label="Reset with new words (Ctrl+C)"
              title="Reset with new words (Ctrl+C)"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              onClick={handleRepeat}
              aria-label="Repeat same words (Ctrl+V)"
              title="Repeat same words (Ctrl+V)"
            >
              <Repeat className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main typing arena OR finished results summary */}
      {status !== "finished" ? (
        <div className="flex flex-col gap-3">
          <div
            ref={typingSurfaceRef}
            role="textbox"
            tabIndex={0}
            aria-label="Typing test area. Click and start typing to begin."
            aria-multiline="true"
            data-testid="typing-surface"
            onKeyDown={handleSurfaceKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onClick={() => typingSurfaceRef.current?.focus({ preventScroll: true })}
            className={cn(
              "relative cursor-text rounded-2xl border bg-card p-6 shadow-lg shadow-primary/5 outline-none transition-[border-color,box-shadow] sm:p-8",
              isFocused
                ? "border-primary/60 ring-3 ring-primary/15"
                : "border-border/80 hover:border-border",
            )}
          >
            <div
              ref={wordsViewportRef}
              className="relative h-[9.5rem] overflow-hidden select-none sm:h-[10.5rem]"
            >
              <div
                ref={wordsInnerRef}
                data-testid="words-container"
                className="flex flex-wrap gap-x-3 gap-y-2 font-mono text-2xl leading-relaxed tracking-wide sm:text-[1.75rem]"
              >
                {words.map((word, wordIdx) => {
                  const typed = typedWords[wordIdx] ?? "";
                  const isActive = wordIdx === currentWordIndex;
                  const isPast = wordIdx < currentWordIndex;
                  const extra =
                    typed.length > word.length ? typed.slice(word.length) : "";
                  const hasPastError = isPast && typed !== word;

                  return (
                    <span
                      key={`${wordIdx}-${word}`}
                      ref={isActive ? activeWordRef : undefined}
                      data-testid={isActive ? "active-word" : undefined}
                      data-word-index={wordIdx}
                      className={cn(
                        "relative inline-flex rounded-sm",
                        hasPastError &&
                          "underline decoration-destructive/70 decoration-2 underline-offset-4",
                      )}
                    >
                      {word.split("").map((char, charIdx) => {
                        const typedChar = typed[charIdx];
                        const isCaretHere =
                          isActive && charIdx === typed.length;

                        let charClass = "text-muted-foreground/65";
                        if (typedChar !== undefined) {
                          charClass =
                            typedChar === char
                              ? "text-foreground"
                              : "rounded-[2px] bg-destructive/15 text-destructive";
                        }

                        return (
                          <span
                            key={charIdx}
                            data-state={
                              typedChar === undefined
                                ? "untyped"
                                : typedChar === char
                                  ? "correct"
                                  : "incorrect"
                            }
                            className={cn("relative", charClass)}
                          >
                            {isCaretHere && (
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "pointer-events-none absolute -left-[1px] top-[0.12em] h-[1.1em] w-[2px] rounded-full bg-primary",
                                  status === "idle" && "animate-pulse",
                                )}
                              />
                            )}
                            {char}
                          </span>
                        );
                      })}

                      {extra.split("").map((extraChar, extraIdx) => (
                        <span
                          key={`extra-${extraIdx}`}
                          data-state="incorrect"
                          className="rounded-[2px] bg-destructive/15 text-destructive/90"
                        >
                          {extraChar}
                        </span>
                      ))}

                      {isActive && typed.length >= word.length && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "pointer-events-none absolute -right-[2px] top-[0.12em] h-[1.1em] w-[2px] rounded-full bg-primary",
                            status === "idle" && "animate-pulse",
                          )}
                        />
                      )}
                    </span>
                  );
                })}
              </div>
            </div>

            {!isFocused && (
              <div className="pointer-events-none mt-4 flex items-center justify-center">
                <span className="rounded-full border border-border bg-background/95 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
                  Click here or start typing to focus
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
            <span>{currentDifficultyMeta?.hint}</span>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
                  Ctrl+C
                </kbd>
                <span>New words</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
                  Ctrl+V
                </kbd>
                <span>Repeat words</span>
              </span>
            </div>
          </div>
        </div>
      ) : (
        <Card
          data-testid="results-summary"
          className="border-border/80 bg-card shadow-xl shadow-primary/10"
        >
          <CardHeader className="gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Trophy className="size-5" aria-hidden="true" />
              </span>
              <div>
                <CardTitle className="text-xl font-bold tracking-tight">
                  Run complete
                </CardTitle>
                <CardDescription>{typedTextPreview}</CardDescription>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleRepeat}
                className="h-9 gap-2 px-3.5"
              >
                <Repeat className="size-4" aria-hidden="true" />
                Repeat
                <kbd className="ml-0.5 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  Ctrl+V
                </kbd>
              </Button>
              <Button
                type="button"
                onClick={handleReset}
                className="h-9 gap-2 px-3.5"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                New words
                <kbd className="ml-0.5 rounded border border-primary-foreground/25 bg-primary-foreground/15 px-1.5 py-0.5 font-mono text-[10px] text-primary-foreground">
                  Ctrl+C
                </kbd>
              </Button>
            </div>
          </CardHeader>

          <CardContent className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-border/70 bg-muted/40 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  WPM
                </p>
                <p
                  data-testid="result-wpm"
                  className="mt-1 font-mono text-3xl font-bold tabular-nums text-primary"
                >
                  {metrics.wpm}
                </p>
              </div>
              <div className="rounded-xl border border-border/70 bg-muted/40 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Accuracy
                </p>
                <p
                  data-testid="result-accuracy"
                  className="mt-1 font-mono text-3xl font-bold tabular-nums text-foreground"
                >
                  {metrics.accuracy}%
                </p>
              </div>
              <div className="rounded-xl border border-border/70 bg-muted/40 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Time
                </p>
                <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-foreground">
                  {formatSeconds(elapsedMs)}
                </p>
              </div>
              <div className="rounded-xl border border-border/70 bg-muted/40 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Words
                </p>
                <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-foreground">
                  {metrics.completedWords}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border/70 pt-4 text-sm text-muted-foreground">
              <span>
                Raw WPM:{" "}
                <strong className="font-mono text-foreground">
                  {metrics.rawWpm}
                </strong>
              </span>
              <span>
                Correct:{" "}
                <strong className="font-mono text-foreground">
                  {metrics.correctChars}
                </strong>
              </span>
              <span>
                Incorrect:{" "}
                <strong className="font-mono text-destructive">
                  {metrics.incorrectChars}
                </strong>
              </span>
              <span>
                Extra:{" "}
                <strong className="font-mono text-destructive">
                  {metrics.extraChars}
                </strong>
              </span>
              <span>
                Missed:{" "}
                <strong className="font-mono text-foreground">
                  {metrics.missedChars}
                </strong>
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
