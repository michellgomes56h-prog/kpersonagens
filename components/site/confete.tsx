import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

type Forma = "circulo" | "anel" | "quadrado" | "triangulo" | "estrela";

const PECAS: { forma: Forma; pos: string; tam: string; dur: string; atraso: string }[] = [
  { forma: "circulo", pos: "left-[5%] top-[10%]", tam: "size-6 sm:size-10", dur: "8s", atraso: "0s" },
  { forma: "estrela", pos: "right-[8%] top-[8%]", tam: "size-9 sm:size-14", dur: "10s", atraso: "-3s" },
  { forma: "anel", pos: "left-[14%] bottom-[22%]", tam: "size-8 sm:size-12", dur: "7s", atraso: "-2s" },
  { forma: "triangulo", pos: "right-[14%] bottom-[24%]", tam: "size-7 sm:size-11", dur: "9s", atraso: "-5s" },
  { forma: "quadrado", pos: "left-[40%] bottom-[3%]", tam: "size-4 sm:size-6", dur: "6s", atraso: "-1s" },
  { forma: "circulo", pos: "right-[34%] bottom-[10%]", tam: "size-5 sm:size-8", dur: "11s", atraso: "-4s" },
  { forma: "estrela", pos: "left-[3%] bottom-[8%]", tam: "size-6 sm:size-9", dur: "9s", atraso: "-6s" },
  { forma: "quadrado", pos: "right-[3%] top-[42%]", tam: "size-5 sm:size-7", dur: "8s", atraso: "-2s" },
];

const FORMA: Record<Forma, string> = {
  circulo: "rounded-full bg-current",
  anel: "rounded-full border-4 border-current",
  quadrado: "rotate-12 rounded-sm bg-current",
  triangulo: "bg-current [clip-path:polygon(50%_0,100%_100%,0_100%)]",
  estrela:
    "bg-current [clip-path:polygon(50%_0,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)]",
};

/** Confete flutuando, só decoração. `cores` são classes text-... (a peça usa currentColor). */
export function Confete({ cores, className }: { cores: string[]; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {PECAS.map((p, i) => (
        <div
          key={i}
          style={{ "--dur": p.dur, "--atraso": p.atraso } as CSSProperties}
          className={cn("bolha absolute", p.pos, p.tam, FORMA[p.forma], cores[i % cores.length])}
        />
      ))}
    </div>
  );
}
