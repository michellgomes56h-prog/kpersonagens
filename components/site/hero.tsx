import type { CSSProperties } from "react";

import { ShinyButton } from "@/components/ui/shiny-button";
import { MENSAGEM_ORCAMENTO, whatsappUrl } from "@/lib/whatsapp";

type Bolha = { classe: string; dur: string; atraso: string };

// Bolhas em azul, amarelo e vermelho, só decoração
const bolhas: Bolha[] = [
  { classe: "-right-16 top-6 size-56 bg-amarelo/25 sm:size-80", dur: "11s", atraso: "0s" },
  { classe: "-left-12 bottom-8 size-32 bg-primary/10 sm:size-52", dur: "9s", atraso: "-3s" },
  { classe: "right-[12%] bottom-10 size-16 border-4 border-vermelho/40 sm:size-24", dur: "7s", atraso: "-2s" },
  { classe: "left-[10%] top-12 size-12 bg-vermelho/20 sm:size-16", dur: "8s", atraso: "-5s" },
  { classe: "left-[30%] bottom-4 size-8 border-4 border-primary/30", dur: "6s", atraso: "-1s" },
  { classe: "right-[28%] top-8 size-10 bg-amarelo/50", dur: "10s", atraso: "-4s" },
];

const atraso = (s: string) => ({ "--atraso": s }) as CSSProperties;

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-background">
      {bolhas.map((b, i) => (
        <div
          key={i}
          aria-hidden="true"
          style={{ "--dur": b.dur, "--atraso": b.atraso } as CSSProperties}
          className={`bolha pointer-events-none absolute rounded-full ${b.classe}`}
        />
      ))}

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 py-20 text-center sm:py-32">
        <h1
          style={atraso("0.05s")}
          className="entrada font-display text-5xl font-bold leading-[1.05] text-primary sm:text-7xl"
        >
          Personagens <span className="marca-texto">vivos</span> para a sua <span className="text-vermelho">festa</span>
        </h1>
        <p
          style={atraso("0.25s")}
          className="entrada mt-6 max-w-xl text-lg text-foreground sm:text-xl"
        >
          Animação com personagens para festas infantis e eventos em Joinville e região
        </p>
        <div style={atraso("0.45s")} className="entrada mt-10">
          <div className="pulso rounded-full">
            <ShinyButton
              href={whatsappUrl(MENSAGEM_ORCAMENTO)}
              label="Pedir orçamento"
              fillColor="#D9261F"
              insetColor="#A81B16"
              accentColor="#FFC400"
              accentSoftColor="#FFE27A"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
