import fs from "node:fs";
import path from "node:path";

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
      className="border-t border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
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
