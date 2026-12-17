import Image from "next/image";
import type { ReactNode } from "react";

import { Confete } from "@/components/site/confete";
import { Onda } from "@/components/site/onda";
import { temas, type Tema } from "@/components/site/temas";
import type { FotoGaleria } from "@/data/galeria";
import { cn } from "@/lib/utils";

type GaleriaProps = {
  id: string;
  titulo: string;
  fotos: FotoGaleria[];
  /** Cor da seção (fundo cheio, onda no topo e título combinando) */
  tema?: Tema;
  /** Cores do confete (classes text-...) */
  confete?: string[];
  /** Colunas no desktop (padrão 4); use 3 quando houver poucas fotos */
  colunasDesktop?: 3 | 4;
  /** Conteúdo extra logo abaixo do título (ex.: atalhos para as temáticas) */
  topo?: ReactNode;
};

export function Galeria({ id, titulo, fotos, tema = "branco", confete, colunasDesktop = 4, topo }: GaleriaProps) {
  const t = temas[tema];
  return (
    <section
      id={id}
      aria-labelledby={`titulo-${id}`}
      className={cn("relative py-20 sm:py-28", t.fundo)}
    >
      <Onda className={t.onda} />
      {confete && <Confete cores={confete} />}
      <div className="relative mx-auto max-w-6xl px-5">
        <h2
          id={`titulo-${id}`}
          className={cn("titulo-secao revelar font-display text-3xl font-bold sm:text-5xl", t.titulo, t.barra)}
        >
          {titulo}
        </h2>
        {topo}

        {/* Mosaico: cada foto aparece inteira, na proporção original, como um adesivo */}
        <ul
          className={cn(
            "mt-8 columns-2 gap-4 sm:mt-12 sm:columns-3 sm:gap-6",
            colunasDesktop === 4 && "lg:columns-4",
          )}
        >
          {fotos.map((f, i) => (
            <li key={f.arquivo} className="revelar mb-4 break-inside-avoid sm:mb-6">
              <div
                className={cn(
                  "rounded-2xl bg-white p-1.5 shadow-[0_8px_0_0_rgb(0_0_0/0.14)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.04] sm:p-2",
                  i % 2 === 0 ? "-rotate-1" : "rotate-1",
                )}
              >
                <Image
                  src={`/galeria/${f.arquivo}`}
                  alt={f.alt}
                  width={f.largura}
                  height={f.altura}
                  loading="lazy"
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
                  className="h-auto w-full rounded-xl bg-secondary"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
