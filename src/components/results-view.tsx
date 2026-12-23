"use client";

import { useLayoutEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Keyboard,
  Repeat,
  RotateCcw,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  formatRunConfig,
  getLastResultServerSnapshot,
  getLastResultSnapshot,
  savePendingTestStart,
  subscribeLastResult,
  type StoredTypingResult,
} from "@/lib/results-storage";
import { formatSeconds } from "@/lib/typing";
import { cn } from "@/lib/utils";

type ResultsScreen = "summary" | "details";

export function ResultsView() {
  const router = useRouter();
  const result = useSyncExternalStore(
    subscribeLastResult,
    getLastResultSnapshot,
    getLastResultServerSnapshot,
  );
  const [screen, setScreen] = useState<ResultsScreen>("summary");

  // Reset to Screen 1 (Summary) when Next.js Activity hides this route so each
  // new visit starts on the summary screen.
  useLayoutEffect(() => {
    return () => {
      setScreen("summary");
    };
  }, []);

  if (result === undefined) {
    return (
      <div className="mx-auto w-full max-w-4xl">
        <Card className="border-border/80 bg-card/80 shadow-xl shadow-primary/10">
          <CardContent className="flex min-h-[20rem] items-center justify-center">
            <p className="text-sm text-muted-foreground">Loading results…</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (result === null) {
    return (
      <div className="mx-auto w-full max-w-xl">
        <Card
          data-testid="results-empty"
          className="border-border/80 bg-card text-center shadow-xl shadow-primary/10"
        >
          <CardHeader className="items-center gap-3 pt-8">
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Keyboard className="size-6" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1.5">
              <CardTitle className="text-2xl font-bold tracking-tight">
                No test results yet
              </CardTitle>
              <CardDescription className="mx-auto max-w-sm leading-relaxed">
                Complete a typing test to see your speed, accuracy, and detailed
                character breakdown.
              </CardDescription>
            </div>
          </CardHeader>
          <CardFooter className="justify-center border-t-0 bg-transparent pb-8 pt-2">
            <Button asChild size="lg" className="h-11 px-5">
              <Link href="/modes">
                Start a typing test
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  const runConfig = formatRunConfig(
    result.mode,
    result.option,
    result.difficulty,
  );
  const { metrics } = result;
  const difficultyLabel = result.difficulty === "hard" ? "Hard" : "Normal";
  const breakdownTotal =
    metrics.correctChars +
    metrics.incorrectChars +
    metrics.extraChars +
    metrics.missedChars;

  function handleRepeat(current: StoredTypingResult) {
    savePendingTestStart({
      type: "repeat",
      mode: current.mode,
      option: current.option,
      difficulty: current.difficulty,
      words: [...current.words],
    });
    router.push("/modes");
  }

  function handleNewTest(current: StoredTypingResult) {
    savePendingTestStart({
      type: "new",
      mode: current.mode,
      option: current.option,
      difficulty: current.difficulty,
      previousFirstWord: current.words[0],
    });
    router.push("/modes");
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2 text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Results
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {screen === "summary" ? "Run complete" : "Detailed stats"}
          </h1>
          <p
            data-testid="result-config"
            className="text-sm text-muted-foreground sm:text-base"
          >
            {runConfig}
          </p>
        </div>

        <nav
          aria-label="Results screens"
          className="inline-flex self-center rounded-lg bg-muted p-[3px] sm:self-auto"
        >
          <button
            type="button"
            aria-current={screen === "summary" ? "step" : undefined}
            onClick={() => setScreen("summary")}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
              screen === "summary"
                ? "bg-background text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span className="font-mono text-xs opacity-75">1</span>
            Summary
          </button>
          <button
            type="button"
            aria-current={screen === "details" ? "step" : undefined}
            onClick={() => setScreen("details")}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
              screen === "details"
                ? "bg-background text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span className="font-mono text-xs opacity-75">2</span>
            Details
          </button>
        </nav>
      </div>

      {screen === "summary" ? (
        <Card
          data-testid="results-summary-screen"
          className="border-border/80 bg-card shadow-xl shadow-primary/10"
        >
          <CardHeader className="gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Trophy className="size-5" aria-hidden="true" />
              </span>
              <div>
                <CardTitle className="text-xl font-bold tracking-tight">
                  Summary
                </CardTitle>
                <CardDescription>
                  Screen 1 of 2 · Headline speed and accuracy
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-primary/25 bg-primary/5 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  WPM
                </p>
                <p
                  data-testid="result-wpm"
                  className="mt-1.5 font-mono text-4xl font-bold tabular-nums text-primary"
                >
                  {metrics.wpm}
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/40 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Accuracy
                </p>
                <p
                  data-testid="result-accuracy"
                  className="mt-1.5 font-mono text-4xl font-bold tabular-nums text-foreground"
                >
                  {metrics.accuracy}%
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/40 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Time
                </p>
                <p
                  data-testid="result-time"
                  className="mt-1.5 font-mono text-4xl font-bold tabular-nums text-foreground"
                >
                  {formatSeconds(result.elapsedMs)}
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/40 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Words
                </p>
                <p
                  data-testid="result-words"
                  className="mt-1.5 font-mono text-4xl font-bold tabular-nums text-foreground"
                >
                  {metrics.completedWords}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-border/70 bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
              <span>
                Mode:{" "}
                <strong className="font-semibold text-foreground">
                  {result.mode === "time" ? "Time" : "Words"}
                </strong>
              </span>
              <span>
                {result.mode === "time" ? "Duration" : "Target"}:{" "}
                <strong className="font-mono font-semibold text-foreground">
                  {result.mode === "time"
                    ? `${result.option}s`
                    : `${result.option} words`}
                </strong>
              </span>
              <span>
                Difficulty:{" "}
                <strong className="font-semibold text-foreground">
                  {difficultyLabel}
                </strong>
              </span>
            </div>
          </CardContent>

          <CardFooter className="flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleRepeat(result)}
                className="h-9 gap-2 px-3.5"
              >
                <Repeat className="size-4" aria-hidden="true" />
                Repeat
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => handleNewTest(result)}
                className="h-9 gap-2 px-3.5"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                New test
              </Button>
            </div>

            <Button
              type="button"
              onClick={() => setScreen("details")}
              className="h-9 gap-2 px-4"
            >
              View details
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <Card
          data-testid="results-details-screen"
          className="border-border/80 bg-card shadow-xl shadow-primary/10"
        >
          <CardHeader className="gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BarChart3 className="size-5" aria-hidden="true" />
              </span>
              <div>
                <CardTitle className="text-xl font-bold tracking-tight">
                  Character breakdown
                </CardTitle>
                <CardDescription>
                  Screen 2 of 2 · Raw speed and character counts
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-primary/25 bg-primary/5 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Raw WPM
                </p>
                <p
                  data-testid="result-raw-wpm"
                  className="mt-1.5 font-mono text-4xl font-bold tabular-nums text-primary"
                >
                  {metrics.rawWpm}
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/40 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Net WPM
                </p>
                <p className="mt-1.5 font-mono text-4xl font-bold tabular-nums text-foreground">
                  {metrics.wpm}
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/40 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Total typed
                </p>
                <p className="mt-1.5 font-mono text-4xl font-bold tabular-nums text-foreground">
                  {metrics.totalTypedChars}
                </p>
              </div>
            </div>

            {breakdownTotal > 0 && (
              <div
                aria-hidden="true"
                className="flex h-3 w-full overflow-hidden rounded-full bg-muted"
              >
                <span
                  className="bg-primary transition-all"
                  style={{
                    width: `${(metrics.correctChars / breakdownTotal) * 100}%`,
                  }}
                />
                <span
                  className="bg-destructive transition-all"
                  style={{
                    width: `${(metrics.incorrectChars / breakdownTotal) * 100}%`,
                  }}
                />
                <span
                  className="bg-destructive/60 transition-all"
                  style={{
                    width: `${(metrics.extraChars / breakdownTotal) * 100}%`,
                  }}
                />
                <span
                  className="bg-muted-foreground/40 transition-all"
                  style={{
                    width: `${(metrics.missedChars / breakdownTotal) * 100}%`,
                  }}
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-border/70 bg-muted/40 p-4">
                <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-primary"
                  />
                  Correct
                </p>
                <p
                  data-testid="result-correct-chars"
                  className="mt-1.5 font-mono text-3xl font-bold tabular-nums text-foreground"
                >
                  {metrics.correctChars}
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/40 p-4">
                <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-destructive"
                  />
                  Incorrect
                </p>
                <p
                  data-testid="result-incorrect-chars"
                  className="mt-1.5 font-mono text-3xl font-bold tabular-nums text-destructive"
                >
                  {metrics.incorrectChars}
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/40 p-4">
                <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-destructive/60"
                  />
                  Extra
                </p>
                <p
                  data-testid="result-extra-chars"
                  className="mt-1.5 font-mono text-3xl font-bold tabular-nums text-destructive"
                >
                  {metrics.extraChars}
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/40 p-4">
                <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-muted-foreground/40"
                  />
                  Missed
                </p>
                <p
                  data-testid="result-missed-chars"
                  className="mt-1.5 font-mono text-3xl font-bold tabular-nums text-foreground"
                >
                  {metrics.missedChars}
                </p>
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setScreen("summary")}
              className="h-9 gap-2 px-3.5"
            >
              <ArrowLeft data-icon="inline-start" aria-hidden="true" />
              Back
            </Button>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleRepeat(result)}
                className="h-9 gap-2 px-3.5"
              >
                <Repeat className="size-4" aria-hidden="true" />
                Repeat
              </Button>
              <Button
                type="button"
                onClick={() => handleNewTest(result)}
                className="h-9 gap-2 px-3.5"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                New test
              </Button>
            </div>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
