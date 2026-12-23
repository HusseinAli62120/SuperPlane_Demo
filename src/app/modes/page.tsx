import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Keyboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Modes — TypeRush",
  description:
    "The TypeRush typing modes are coming soon. Return home to get started.",
};

export default function ModesPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 px-6 py-20">
      <Card className="w-full max-w-lg border-border/80 bg-card text-center shadow-xl shadow-primary/10">
        <CardHeader className="items-center gap-4">
          <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/30">
            <Keyboard className="size-6" aria-hidden="true" />
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <Clock className="size-3.5" aria-hidden="true" />
            Coming soon
          </span>
          <CardTitle>
            <h1
              id="modes-title"
              className="text-3xl font-bold tracking-tight text-foreground"
            >
              The typing arena is coming soon
            </h1>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <p className="text-base leading-relaxed text-muted-foreground">
            Timed tests, word count challenges, quotes, and focused practice
            are on the way. Check back soon to pick your mode and start typing.
          </p>
          <Button asChild size="lg" className="h-11 px-5">
            <Link href="/">
              <ArrowLeft data-icon="inline-start" aria-hidden="true" />
              Back to home
            </Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
