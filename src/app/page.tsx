import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Gauge,
  Keyboard,
  Quote,
  Repeat,
  Sparkles,
  Target,
  Type,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { KeyboardVisual } from "@/components/keyboard-visual";
import { TypingText } from "@/components/typing-text";

const HERO_PHRASES = [
  "type faster.",
  "race the clock.",
  "master every key.",
  "beat your best.",
];

const FEATURES = [
  {
    icon: Gauge,
    title: "Live WPM tracking",
    description:
      "Watch your words per minute update in real time as you type and see how you improve with every run.",
  },
  {
    icon: Target,
    title: "Accuracy feedback",
    description:
      "Catch mistyped letters instantly and learn where your fingers slow down so you can fix habits early.",
  },
  {
    icon: Zap,
    title: "Instant results",
    description:
      "Finish a round and get a clear summary of your speed, accuracy, and consistency right away.",
  },
  {
    icon: Sparkles,
    title: "Focused practice",
    description:
      "Repeat short drills on tricky words and key combinations to build muscle memory without the guesswork.",
  },
];

const MODES = [
  {
    icon: Clock,
    title: "Timed test",
    description:
      "Pick 15, 30, or 60 seconds and race the clock for a quick speed check or a full sprint.",
  },
  {
    icon: Type,
    title: "Word count",
    description:
      "Type a set number of words, from 10 to 100, and keep your focus on clean, steady rhythm.",
  },
  {
    icon: Quote,
    title: "Quotes",
    description:
      "Practice with short passages and famous lines while you build speed and punctuation accuracy.",
  },
  {
    icon: Repeat,
    title: "Practice",
    description:
      "Drill individual words and repeatable lessons at your own pace to strengthen weak spots.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6"
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/30">
              <Keyboard className="size-4" aria-hidden="true" />
            </span>
            <span>
              Type<span className="text-primary">Rush</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#modes" className="transition-colors hover:text-foreground">
              Modes
            </a>
          </div>

          <Button asChild size="lg" className="h-10 px-4">
            <Link href="/modes">
              Start typing
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section
          aria-labelledby="hero-title"
          className="relative overflow-hidden px-6 py-20 md:py-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,var(--color-rose-100),transparent_45%),radial-gradient(circle_at_bottom_right,var(--color-rose-50),transparent_40%)] dark:bg-[radial-gradient(circle_at_top_left,oklch(0.3_0.09_14/0.6),transparent_45%),radial-gradient(circle_at_bottom_right,oklch(0.25_0.07_14/0.5),transparent_40%)]"
          />

          <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col items-start gap-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                <Gauge className="size-3.5" aria-hidden="true" />
                Typing speed trainer
              </span>

              <h1
                id="hero-title"
                className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl"
              >
                TypeRush:{" "}
                <TypingText
                  phrases={HERO_PHRASES}
                  className="text-primary"
                />
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                Measure your words per minute, sharpen your accuracy, and build
                lasting keyboard confidence with quick, focused typing tests.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="h-12 px-6 text-base">
                  <Link href="/modes">
                    Start typing now
                    <ArrowRight data-icon="inline-end" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 px-6 text-base"
                >
                  <a href="#modes">Explore modes</a>
                </Button>
              </div>

              <p className="text-sm text-muted-foreground">
                No account needed. Pick a mode and start your first run in
                seconds.
              </p>
            </div>

            <div className="flex justify-center lg:justify-end">
              <KeyboardVisual />
            </div>
          </div>
        </section>

        <section
          id="features"
          aria-labelledby="features-title"
          className="border-t border-border/60 px-6 py-20 md:py-24"
        >
          <div className="mx-auto w-full max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Why TypeRush
              </p>
              <h2
                id="features-title"
                className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                Everything you need to type with confidence
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Clear feedback and simple tools help you see progress without
                getting in the way of the keys.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card
                    key={feature.title}
                    className="border-border/80 bg-card/80 transition-colors hover:border-primary/40"
                  >
                    <CardHeader>
                      <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <CardTitle className="text-base font-semibold">
                        {feature.title}
                      </CardTitle>
                      <CardDescription className="leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="modes"
          aria-labelledby="modes-title"
          className="border-t border-border/60 bg-muted/40 px-6 py-20 md:py-24"
        >
          <div className="mx-auto w-full max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Typing modes
              </p>
              <h2
                id="modes-title"
                className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                Pick a mode that fits your session
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Whether you have thirty seconds or want a longer practice
                block, there is a mode for the moment.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MODES.map((mode) => {
                const Icon = mode.icon;
                return (
                  <Card
                    key={mode.title}
                    className="border-border/80 bg-card transition-colors hover:border-primary/40"
                  >
                    <CardHeader>
                      <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <CardTitle className="text-base font-semibold">
                        {mode.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {mode.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="mt-10">
              <Button asChild size="lg" className="h-11 px-5">
                <Link href="/modes">
                  Choose a mode
                  <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 px-6 py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
          <p>TypeRush — train your fingers, track your speed.</p>
          <Link href="/modes" className="font-medium text-primary hover:underline">
            Get started
          </Link>
        </div>
      </footer>
    </div>
  );
}
