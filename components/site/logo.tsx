import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-kpersonagens.png"
      alt="Kpersonagens Festas e Eventos"
      width={1000}
      height={299}
      className={cn("h-11 w-auto sm:h-14", className)}
    />
  );
}
