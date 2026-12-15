import fs from "node:fs";
import path from "node:path";

import { Onda } from "@/components/site/onda";
import { Confete } from "@/components/site/confete";
import { CarrosselPersonagens } from "@/components/site/carrossel-personagens";
import { personagens } from "@/data/personagens";

export function Personagens() {
  const pasta = path.join(process.cwd(), "public", "personagens");
  const itens = personagens.map((p) => ({
    ...p,
    disponivel: fs.existsSync(path.join(pasta, p.arquivo)),
  }));

  return (
    <section
      id="personagens"
      aria-labelledby="titulo-personagens"
      className="relative bg-background py-20 sm:py-28"
    >
      <Onda className="text-background" />
      <Confete cores={["text-amarelo", "text-vermelho", "text-primary"]} className="opacity-60" />
      <div className="relative mx-auto max-w-6xl px-5">
        <h2
          id="titulo-personagens"
          className="titulo-secao revelar font-display text-3xl font-bold text-primary sm:text-5xl"
        >
          Nossos personagens
        </h2>
      </div>
      <CarrosselPersonagens itens={itens} />
    </section>
  );
}
