import { ExternalLink, MapPin } from "lucide-react";

import { Onda } from "@/components/site/onda";

const ENDERECO = "Rua Carlos Koepp, 91, Saguaçu, Joinville/SC";
const MAPA_EMBED =
  "https://www.google.com/maps?q=Rua+Carlos+Koepp+91+Saguacu+Joinville+SC&output=embed";
const MAPA_LINK =
  "https://www.google.com/maps/search/?api=1&query=Rua+Carlos+Koepp+91+Saguacu+Joinville+SC";

export function Localizacao() {
  return (
    <section
      id="localizacao"
      aria-labelledby="titulo-localizacao"
      className="relative bg-background py-20 sm:py-28"
    >
      <Onda className="text-background" />
      <div className="mx-auto max-w-4xl px-5">
        <h2
          id="titulo-localizacao"
          className="titulo-secao revelar font-display text-3xl font-bold text-primary sm:text-5xl"
        >
          Onde nos encontrar
        </h2>

        <p className="revelar mt-5 flex items-start gap-2 text-lg text-foreground">
          <MapPin className="mt-1 size-5 shrink-0 text-vermelho" aria-hidden="true" />
          <span>{ENDERECO}</span>
        </p>

        <div className="revelar mt-6 overflow-hidden rounded-2xl border-4 border-vermelho bg-secondary shadow-[0_8px_0_0_var(--amarelo)]">
          <iframe
            title="Mapa com a localização da Kpersonagens, Rua Carlos Koepp, 91, Saguaçu, Joinville/SC"
            src={MAPA_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-80 w-full border-0 sm:h-96"
          />
        </div>

        <a
          href={MAPA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4"
        >
          Abrir no Google Maps
          <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
