import { ShinyButton } from "@/components/ui/shiny-button";
import { MENSAGEM_ORCAMENTO, whatsappUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-background">
      {/* bolhas suaves, só decoração */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-8 size-56 rounded-full bg-secondary sm:size-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 bottom-6 size-32 rounded-full bg-secondary sm:size-48"
      />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 py-20 text-center sm:py-32">
        <h1 className="font-display text-5xl font-bold leading-[1.05] text-primary sm:text-7xl">
          Personagens vivos para a sua festa
        </h1>
        <p className="mt-6 max-w-xl text-lg text-foreground sm:text-xl">
          Animação com personagens para festas infantis e eventos em Joinville e região
        </p>
        <div className="mt-10">
          <ShinyButton href={whatsappUrl(MENSAGEM_ORCAMENTO)}>Pedir orçamento</ShinyButton>
        </div>
      </div>
    </section>
  );
}
