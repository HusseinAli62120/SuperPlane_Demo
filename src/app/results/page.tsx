import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { ResultsView } from "@/components/results-view";

export const metadata: Metadata = {
  title: "Results — TypeRush",
  description:
    "Review your typing test summary, WPM, accuracy, and detailed character breakdown.",
};

export default function ResultsPage() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-6 py-12 sm:py-16">
        <ResultsView />
      </main>
    </div>
  );
}
