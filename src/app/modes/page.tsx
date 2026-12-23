import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { TypingTest } from "@/components/typing-test";

export const metadata: Metadata = {
  title: "Typing Test — TypeRush",
  description:
    "Practice your typing speed and accuracy with Time and Words modes, Normal and Hard word sets, and live WPM tracking.",
};

export default function ModesPage() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-6 py-12 sm:py-16">
        <TypingTest />
      </main>
    </div>
  );
}
