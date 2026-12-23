import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TypeRush — Typing Speed Trainer",
  description:
    "Test your typing speed, improve accuracy, and practice with timed tests, word counts, quotes, and focused keyboard drills.",
};

const THEME_INIT_SCRIPT = `
(() => {
  try {
    const saved = localStorage.getItem("typerush-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved ? saved === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", isDark);
  } catch {
    // Ignore storage access errors.
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
