"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

type TypingTextProps = {
  phrases: string[];
  className?: string;
};

export function TypingText({ phrases, className }: TypingTextProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(() => phrases[0]?.length ?? 0);
  const [isDeleting, setIsDeleting] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const currentPhrase = phrases[phraseIndex] ?? "";
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex < currentPhrase.length) {
      timeout = setTimeout(() => setCharIndex((value) => value + 1), 70);
    } else if (!isDeleting && charIndex === currentPhrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((value) => value - 1), 35);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((value) => (value + 1) % phrases.length);
        setCharIndex(0);
      }, 250);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex, phrases, reducedMotion]);

  const activePhrase = reducedMotion ? phrases[0] : (phrases[phraseIndex] ?? "");
  const visibleText = reducedMotion
    ? activePhrase
    : activePhrase.slice(0, charIndex);

  return (
    <span className={className}>
      {visibleText}
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[0.85em] w-0.5 animate-pulse rounded-full bg-primary align-middle"
        />
      )}
    </span>
  );
}
