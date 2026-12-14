import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

export function Brand({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="M Motors — página inicial"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <span className="grid size-9 place-items-center border border-primary/70 font-display text-lg font-medium tracking-tight text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        M
      </span>
      <span className="flex flex-col">
        <span className="font-display text-sm font-semibold tracking-[0.28em] text-foreground">
          MOTORS
        </span>
        <span className="mt-0.5 text-[0.48rem] tracking-[0.24em] text-muted-foreground uppercase">
          Quality Car
        </span>
      </span>
    </Link>
  );
}
