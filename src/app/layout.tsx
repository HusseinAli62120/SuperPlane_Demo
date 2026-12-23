import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TypeRush — Typing Speed Trainer",
  description:
    "Test your typing speed, improve accuracy, and practice with timed tests, word counts, quotes, and focused keyboard drills.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
