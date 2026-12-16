import type { CSSProperties } from "react";

import { Confete } from "@/components/site/confete";
import { ArrowDown } from "lucide-react";

import { ShinyButton } from "@/components/ui/shiny-button";
import { MENSAGEM_ORCAMENTO, whatsappUrl } from "@/lib/whatsapp";

const atraso = (s: string) => ({ "--atraso": s }) as CSSProperties;

export function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-primary bg-[radial-gradient(70%_60%_at_50%_0%,#4a78e0,transparent)] text-white"
    >
      <Confete cores={["text-amarelo", "text-vermelho", "text-white", "text-amarelo", "text-white", "text-vermelho"]} />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 pb-28 pt-16 text-center sm:pb-40 sm:pt-28">
        <h1
          style={atraso("0.05s")}
          className="entrada font-display text-5xl font-bold leading-[1.1] sm:text-7xl"
        >
          Personagens <span className="text-amarelo">vivos</span> para a sua{" "}
          <span className="inline-block -rotate-3 rounded-2xl bg-vermelho px-3 pb-1 shadow-[0_6px_0_0_rgb(0_0_0/0.18)]">
            festa
          </span>
        </h1>
        <p
          style={atraso("0.25s")}
          className="entrada mt-7 max-w-xl text-lg font-medium sm:text-xl"
        >
          Animação com personagens para festas infantis e eventos em Joinville e região
        </p>
        <div style={atraso("0.45s")} className="entrada mt-10">
          <div className="pulso balanca rounded-full">
            <ShinyButton
              href={whatsappUrl(MENSAGEM_ORCAMENTO)}
              label="Pedir orçamento"
              fillColor="#FFC400"
              labelColor="#22222A"
              insetColor="#D9A400"
              accentColor="#FFFFFF"
              accentSoftColor="#FFF4CC"
            />
          </div>
          <a
            href="#personagens"
            className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-white px-5 py-2.5 font-display text-base font-semibold text-white transition-colors hover:bg-white hover:text-primary"
          >
            Ver os personagens
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
