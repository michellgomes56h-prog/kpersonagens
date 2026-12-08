import { EscolhaPersonagem } from "@/components/site/escolha-personagem";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Localizacao } from "@/components/site/localizacao";
import { Personagens } from "@/components/site/personagens";
import { Rodape } from "@/components/site/rodape";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Personagens />
        <EscolhaPersonagem />
        <Localizacao />
      </main>
      <Rodape />
    </>
  );
}
