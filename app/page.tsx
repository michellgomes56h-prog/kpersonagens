import { Galeria } from "@/components/site/galeria";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Localizacao } from "@/components/site/localizacao";
import { Personagens } from "@/components/site/personagens";
import { Sobre } from "@/components/site/sobre";
import { Videos } from "@/components/site/videos";
import Footer02 from "@/components/ui/footer-02";
import { blocosDaGaleria } from "@/data/galeria";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Personagens />
        {blocosDaGaleria.map((bloco, i) => {
          const claro = i % 2 === 0;
          return (
            <Galeria
              key={bloco.id}
              id={bloco.id}
              titulo={bloco.titulo}
              fotos={bloco.fotos}
              tema={claro ? "amarelo" : "azul"}
              colunasDesktop={bloco.fotos.length < 8 ? 3 : 4}
              confete={
                claro ? ["text-primary", "text-vermelho", "text-white"] : ["text-amarelo", "text-vermelho", "text-white"]
              }
              topo={
                i === 0 && blocosDaGaleria.length > 1 ? (
                  <nav aria-label="Fotos por temática" className="mt-6 flex flex-wrap gap-2 sm:mt-8">
                    {blocosDaGaleria.map((b) => (
                      <a
                        key={b.id}
                        href={`#${b.id}`}
                        className="rounded-full border-2 border-primary bg-white px-4 py-1.5 font-display text-sm font-bold text-primary shadow-[0_3px_0_0_rgb(0_0_0/0.14)] transition-transform hover:-translate-y-0.5 sm:text-base"
                      >
                        {b.curto}
                      </a>
                    ))}
                  </nav>
                ) : null
              }
            />
          );
        })}
        <Videos />
        <Sobre />
        <Localizacao />
      </main>
      <Footer02 />
    </>
  );
}
