"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Personagem } from "@/data/personagens";
import { cn } from "@/lib/utils";
import { slugDoPersonagem } from "@/lib/personagem";
import { whatsappUrl } from "@/lib/whatsapp";

type Item = Personagem & { disponivel: boolean };

// Cada card é um "adesivo" colorido, alternando azul, vermelho e amarelo
const CARDS = [
  { moldura: "bg-primary", fundo: "bg-azul-claro", botao: "text-primary", giro: "-rotate-2" },
  { moldura: "bg-vermelho", fundo: "bg-vermelho-claro", botao: "text-vermelho", giro: "rotate-2" },
  { moldura: "bg-amarelo", fundo: "bg-amarelo-claro", botao: "text-foreground", giro: "-rotate-1" },
] as const;

type Filtro = "todos" | "individuais" | "coletivos";

const proporcaoReal = (p: Item) => Boolean(p.largura && p.altura);
const razao = (p: Item) => (p.largura as number) / (p.altura as number);
// Largura do card conforme o formato da foto: deitada larga, quase quadrada média, em pé estreita
const larguraCard = (p: Item) =>
  !proporcaoReal(p) || razao(p) < 0.9
    ? "w-[42vw] sm:w-56 lg:w-60"
    : razao(p) < 1.45
      ? "w-[66vw] sm:w-80 lg:w-[22rem]"
      : "w-[86vw] sm:w-[26rem] lg:w-[30rem]";
const tamanhoFoto = (p: Item) =>
  !proporcaoReal(p) || razao(p) < 0.9
    ? "(min-width: 1024px) 240px, (min-width: 640px) 224px, 42vw"
    : razao(p) < 1.45
      ? "(min-width: 1024px) 352px, (min-width: 640px) 320px, 66vw"
      : "(min-width: 1024px) 480px, (min-width: 640px) 416px, 86vw";

export function CarrosselPersonagens({ itens: todos }: { itens: Item[] }) {
  const trilho = useRef<HTMLUListElement>(null);
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [podeAvancar, setPodeAvancar] = useState(true);

  const individuais = todos.filter((p) => !p.grupo);
  const coletivos = todos.filter((p) => p.grupo);
  const itens = filtro === "individuais" ? individuais : filtro === "coletivos" ? coletivos : todos;

  const FILTROS: { id: Filtro; rotulo: string; total: number }[] = [
    { id: "todos", rotulo: "Todos", total: todos.length },
    { id: "individuais", rotulo: "Individuais", total: individuais.length },
    { id: "coletivos", rotulo: "Coletivos", total: coletivos.length },
  ];

  const atualizarSetas = useCallback(() => {
    const el = trilho.current;
    if (!el) return;
    setPodeVoltar(el.scrollLeft > 8);
    setPodeAvancar(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    trilho.current?.scrollTo({ left: 0, behavior: "auto" });
    atualizarSetas();
  }, [filtro, atualizarSetas]);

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
    // O WhatsApp não aceita foto anexada por link. O endereço /p/<personagem> faz o WhatsApp
    // montar um cartão com a foto do personagem dentro da conversa.
    const link = `${window.location.origin}/p/${slugDoPersonagem(p.arquivo)}`;
    const texto = p.disponivel
      ? `Oi, tudo bem? Vim pelo site e quero esse personagem:\n${link}`
      : "Oi, tudo bem? Vim pelo site e gostaria de informações sobre esse personagem.";
    window.open(whatsappUrl(texto), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="relative mt-6 sm:mt-8">
      <div className="relative mx-auto max-w-6xl px-5">
        <p className="flex items-center gap-2 font-display text-lg font-semibold text-foreground sm:text-xl">
          Deslize para o lado e escolha o seu
          <ArrowRight className="empurra size-6 shrink-0 text-vermelho" aria-hidden="true" />
        </p>
        <div role="group" aria-label="Filtrar personagens" className="mt-4 flex flex-wrap gap-2">
          {FILTROS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filtro === f.id}
              onClick={() => setFiltro(f.id)}
              className={cn(
                "rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors",
                filtro === f.id
                  ? "border-primary bg-primary text-white"
                  : "border-primary bg-white text-primary hover:bg-azul-claro",
              )}
            >
              {f.rotulo} <span className="opacity-70">({f.total})</span>
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={trilho}
        onScroll={atualizarSetas}
        aria-label="Lista de personagens, role para o lado"
        tabIndex={0}
        className="sem-barra mt-2 flex items-center snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-[var(--borda)] px-[var(--borda)] py-5 [--borda:1.25rem] sm:gap-5 lg:[--borda:max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
      >
        {itens.map((p, i) => (
          <li
            key={`${filtro}-${p.arquivo}`}
            className={cn("shrink-0 snap-start", larguraCard(p))}
          >
            <figure
              className={cn(
                "group rounded-3xl p-2 shadow-[0_8px_0_0_rgb(0_0_0/0.14)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1.5 hover:scale-[1.03]",
                CARDS[i % 3].moldura,
                CARDS[i % 3].giro,
              )}
            >
              <div
                style={proporcaoReal(p) ? { aspectRatio: `${p.largura} / ${p.altura}` } : undefined}
                className={cn(
                  "relative overflow-hidden rounded-2xl",
                  !proporcaoReal(p) && "aspect-[3/4]",
                  CARDS[i % 3].fundo,
                )}
              >
                {p.disponivel ? (
                  <Image
                    src={`/personagens/${p.arquivo}`}
                    alt={p.nome ?? p.alt ?? "Foto de personagem"}
                    fill
                    sizes={tamanhoFoto(p)}
                    loading="lazy"
                    style={p.grupo || proporcaoReal(p) ? undefined : { objectPosition: p.posicao }}
                    className={cn(
                      "transition-transform duration-500",
                      // Foto com medidas reais: o quadro tem a mesma proporção, então nada é cortado
                      proporcaoReal(p)
                        ? "object-cover"
                        : p.grupo
                          ? "object-contain"
                          : "object-cover group-hover:scale-105",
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

      {/* Setas sobre a lista: sempre visíveis, inclusive no celular */}
      {podeVoltar && (
        <button
          type="button"
          onClick={() => rolar(-1)}
          aria-label="Personagens anteriores"
          className="absolute left-2 top-[58%] z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-primary text-white shadow-lg transition-transform active:scale-90 sm:left-4 sm:size-12"
        >
          <ChevronLeft className="size-6" aria-hidden="true" />
        </button>
      )}
      {podeAvancar && (
        <button
          type="button"
          onClick={() => rolar(1)}
          aria-label="Próximos personagens"
          className="pulso absolute right-2 top-[58%] z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-vermelho text-white shadow-lg transition-transform active:scale-90 sm:right-4 sm:size-12"
        >
          <ChevronRight className="size-6" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
