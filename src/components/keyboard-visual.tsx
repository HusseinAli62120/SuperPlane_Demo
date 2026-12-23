import { cn } from "@/lib/utils";

const KEY_ROWS: string[][] = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "N", "M"],
];

const HIGHLIGHTED_KEYS = new Set(["E", "R", "T", "F", "J", "U"]);

export function KeyboardVisual() {
  return (
    <div
      role="img"
      aria-label="Minimal TypeRush keyboard preview with highlighted keys"
      data-testid="keyboard-visual"
      className="w-full max-w-md rounded-2xl border border-border/80 bg-card/80 p-4 shadow-xl shadow-primary/10 backdrop-blur"
    >
      <div className="mb-4 flex items-center gap-1.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-primary/70" />
        <span className="size-2.5 rounded-full bg-primary/35" />
        <span className="size-2.5 rounded-full bg-primary/15" />
      </div>

      <div className="flex flex-col gap-2" aria-hidden="true">
        {KEY_ROWS.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="flex justify-center gap-1.5"
          >
            {row.map((key) => {
              const highlighted = HIGHLIGHTED_KEYS.has(key);
              return (
                <span
                  key={key}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-lg border text-xs font-semibold transition-colors sm:size-9",
                    highlighted
                      ? "border-primary/50 bg-primary/15 text-primary shadow-[0_0_18px_-4px] shadow-primary/60"
                      : "border-border bg-background text-muted-foreground",
                  )}
                >
                  {key}
                </span>
              );
            })}
          </div>
        ))}

        <div className="flex justify-center gap-1.5 pt-1">
          <span className="h-8 min-w-16 rounded-lg border border-border bg-background sm:h-9" />
          <span className="flex h-8 min-w-36 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-[10px] font-semibold uppercase tracking-widest text-primary sm:h-9">
            space
          </span>
          <span className="h-8 min-w-16 rounded-lg border border-border bg-background sm:h-9" />
        </div>
      </div>
    </div>
  );
}
