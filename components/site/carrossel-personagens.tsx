"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Personagem } from "@/data/personagens";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

type Item = Personagem & { disponivel: boolean };

// Cada card é um "adesivo" colorido, alternando azul, vermelho e amarelo
const CARDS = [
  { moldura: "bg-primary", fundo: "bg-azul-claro", botao: "text-primary", giro: "-rotate-2" },
  { moldura: "bg-vermelho", fundo: "bg-vermelho-claro", botao: "text-vermelho", giro: "rotate-2" },
  { moldura: "bg-amarelo", fundo: "bg-amarelo-claro", botao: "text-foreground", giro: "-rotate-1" },
] as const;

export function CarrosselPersonagens({ itens }: { itens: Item[] }) {
  const trilho = useRef<HTMLUListElement>(null);

  function rolar(direcao: 1 | -1) {
    const el = trilho.current;
    if (!el) return;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direcao * el.clientWidth * 0.8,
      behavior: reduzir ? "auto" : "smooth",
    });
  }

  function quero(p: Item) {
    // O WhatsApp não anexa arquivo por link: manda o endereço da foto, que aparece como prévia.
    const foto = `${window.location.origin}/personagens/${encodeURI(p.arquivo)}`;
    const texto = p.disponivel
      ? `Oi, tudo bem? Vim pelo site e gostaria de informações sobre esse personagem:\n${foto}`
      : "Oi, tudo bem? Vim pelo site e gostaria de informações sobre esse personagem.";
    window.open(whatsappUrl(texto), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="relative mt-8 sm:mt-12">
      <ul
        ref={trilho}
        aria-label="Lista de personagens, role para o lado"
        tabIndex={0}
        className="revelar sem-barra flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-[var(--borda)] px-[var(--borda)] py-5 [--borda:1.25rem] sm:gap-5 lg:[--borda:max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
      >
        {itens.map((p, i) => (
          <li
            key={p.arquivo}
            className="w-[42vw] shrink-0 snap-start sm:w-56 lg:w-60"
          >
            <figure
              className={cn(
                "group rounded-3xl p-2 shadow-[0_8px_0_0_rgb(0_0_0/0.14)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1.5 hover:scale-[1.03]",
                CARDS[i % 3].moldura,
                CARDS[i % 3].giro,
              )}
            >
              <div className={cn("relative aspect-[3/4] overflow-hidden rounded-2xl", CARDS[i % 3].fundo)}>
                {p.disponivel ? (
                  <Image
                    src={`/personagens/${p.arquivo}`}
                    alt={p.nome ?? "Foto de personagem"}
                    fill
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 224px, 42vw"
                    loading="lazy"
                    style={p.grupo ? undefined : { objectPosition: p.posicao }}
                    className={cn(
                      "transition-transform duration-500",
                      p.grupo ? "object-contain" : "object-cover group-hover:scale-105",
                    )}
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={p.nome ?? "Foto de personagem"}
                    className="flex h-full items-center justify-center p-4 text-center font-display text-lg font-semibold text-foreground"
                  >
                    {p.nome}
                  </div>
                )}
              </div>
              <Button
                type="button"
                size="sm"
                variant="branco"
                onClick={() => quero(p)}
                aria-label={p.nome ? `Quero esse: ${p.nome}` : `Quero esse, personagem ${i + 1}`}
                className={cn("balanca mt-2 w-full transition-transform active:scale-95", CARDS[i % 3].botao)}
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Quero esse
              </Button>
            </figure>
          </li>
        ))}
        <li aria-hidden="true" className="w-1 shrink-0 sm:hidden" />
      </ul>

      <div className="mx-auto mt-6 hidden max-w-6xl items-center justify-end gap-3 px-5 sm:flex">
        <button
          type="button"
          onClick={() => rolar(-1)}
          aria-label="Personagens anteriores"
          className="grid size-11 place-items-center rounded-full border-2 border-primary text-primary transition-colors hover:bg-azul-claro"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => rolar(1)}
          aria-label="Próximos personagens"
          className="grid size-11 place-items-center rounded-full bg-vermelho text-white transition-colors hover:bg-vermelho/90"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
