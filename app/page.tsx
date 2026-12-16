import { Galeria } from "@/components/site/galeria";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Localizacao } from "@/components/site/localizacao";
import { Personagens } from "@/components/site/personagens";
import { Sobre } from "@/components/site/sobre";
import { Videos } from "@/components/site/videos";
import Footer02 from "@/components/ui/footer-02";
import { fotosRecreacao, fotosShows } from "@/data/galeria";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Personagens />
        <Galeria
          id="recreacao"
          titulo="Recreação e oficinas"
          fotos={fotosRecreacao}
          tema="amarelo"
          confete={["text-primary", "text-vermelho", "text-white"]}
        />
        <Galeria
          id="shows"
          titulo="Shows e eventos"
          fotos={fotosShows}
          tema="azul"
          colunasDesktop={3}
          confete={["text-amarelo", "text-vermelho", "text-white"]}
        />
        <Videos />
        <Sobre />
        <Localizacao />
      </main>
      <Footer02 />
    </>
  );
}
