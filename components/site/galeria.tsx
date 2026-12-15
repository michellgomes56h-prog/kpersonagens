import Image from "next/image";

import type { FotoGaleria } from "@/data/galeria";
import { cn } from "@/lib/utils";

type GaleriaProps = {
  id: string;
  titulo: string;
  fotos: FotoGaleria[];
  /** Cor de fundo da seção, para alternar entre branco, amarelo claro e azul claro */
  fundo?: "branco" | "amarelo" | "azul";
  /** Colunas no desktop (padrão 4); use 3 quando houver poucas fotos */
  colunasDesktop?: 3 | 4;
};

const fundos = {
  branco: "bg-background",
  amarelo: "bg-amarelo-claro",
  azul: "bg-azul-claro",
};

export function Galeria({ id, titulo, fotos, fundo = "branco", colunasDesktop = 4 }: GaleriaProps) {
  return (
    <section
      id={id}
      aria-labelledby={`titulo-${id}`}
      className={cn("py-16 sm:py-24", fundos[fundo])}
    >
      <div className="mx-auto max-w-6xl px-5">
        <h2
          id={`titulo-${id}`}
          className="titulo-secao revelar font-display text-3xl font-bold text-primary sm:text-5xl"
        >
          {titulo}
        </h2>

        {/* Mosaico: cada foto aparece inteira, na proporção original */}
        <ul
          className={cn(
            "mt-8 columns-2 gap-3 sm:mt-12 sm:columns-3 sm:gap-5",
            colunasDesktop === 4 && "lg:columns-4",
          )}
        >
          {fotos.map((f) => (
            <li key={f.arquivo} className="revelar mb-3 break-inside-avoid sm:mb-5">
              <Image
                src={`/galeria/${f.arquivo}`}
                alt={f.alt}
                width={f.largura}
                height={f.altura}
                loading="lazy"
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
                className={cn(
                  "h-auto w-full rounded-2xl transition-transform duration-300 hover:scale-[1.02]",
                  "bg-background",
                )}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
