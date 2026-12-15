import { cn } from "@/lib/utils";

/**
 * Onda no topo de uma seção. A cor é a da própria seção (classe text-...),
 * então ela "sobe" sobre a seção de cima e dá o contorno ondulado.
 */
export function Onda({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 block h-6 w-full -translate-y-[calc(100%-1px)] sm:h-12",
        className,
      )}
    >
      <path
        fill="currentColor"
        d="M0 80V44C60 12 120 12 180 44S300 76 360 44S480 12 540 44S660 76 720 44S840 12 900 44S1020 76 1080 44S1200 12 1260 44S1380 76 1440 44V80Z"
      />
    </svg>
  );
}
