import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display text-2xl font-bold leading-none tracking-tight text-primary",
        className,
      )}
    >
      Kpersonagens
    </span>
  );
}
