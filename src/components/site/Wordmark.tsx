import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function LlumarLogo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline font-display leading-none font-bold tracking-[-0.04em] text-foreground select-none",
        className,
      )}
    >
      <span className="text-primary">LL</span>
      <span>umar</span>
    </span>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn("inline-flex items-center", className)}
      aria-label="LLumar — на главную"
    >
      <LlumarLogo className="text-2xl md:text-[1.75rem]" />
    </Link>
  );
}
