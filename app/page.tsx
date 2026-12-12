import { Galeria } from "@/components/site/galeria";
import { EscolhaPersonagem } from "@/components/site/escolha-personagem";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Localizacao } from "@/components/site/localizacao";
import { Personagens } from "@/components/site/personagens";
import { Rodape } from "@/components/site/rodape";
import { fotosRecreacao, fotosShows } from "@/data/galeria";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Personagens />
        <Galeria id="recreacao" titulo="Recreação e oficinas" fotos={fotosRecreacao} fundoCinza />
        <Galeria id="shows" titulo="Shows e eventos" fotos={fotosShows} colunasDesktop={3} />
        <EscolhaPersonagem />
        <Localizacao />
      </main>
      <Rodape />
    </>
  );
}
