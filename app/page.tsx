import { Galeria } from "@/components/site/galeria";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Localizacao } from "@/components/site/localizacao";
import { Personagens } from "@/components/site/personagens";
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
        <Galeria id="recreacao" titulo="Recreação e oficinas" fotos={fotosRecreacao} fundo="amarelo" />
        <Galeria id="shows" titulo="Shows e eventos" fotos={fotosShows} fundo="azul" colunasDesktop={3} />
        <Videos />
        <Localizacao />
      </main>
      <Footer02 />
    </>
  );
}
