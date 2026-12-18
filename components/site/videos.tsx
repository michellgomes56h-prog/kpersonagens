import { Confete } from "@/components/site/confete";
import { Onda } from "@/components/site/onda";
import { temas } from "@/components/site/temas";
import { categorias, type CategoriaId } from "@/data/galeria";
import { ehHorizontal, videos, type VideoSite } from "@/data/videos";
import { cn } from "@/lib/utils";

const t = temas.vermelho;

const VISIVEIS = 12;

const tituloDoBloco: Partial<Record<CategoriaId, string>> = {
  aniversarios: "Animação e recreação",
};

const blocos = categorias
  .map((c) => ({
    id: c.id,
    titulo: tituloDoBloco[c.id] ?? c.titulo,
    videos: videos.filter((v) => (v.tema ?? "aniversarios") === c.id),
  }))
  .filter((b) => b.videos.length > 0);

function Video({ v }: { v: VideoSite }) {
  return (
    <video
      controls
      playsInline
      muted
      preload="none"
      poster={`/videos/${v.capa}`}
      width={v.largura}
      height={v.altura}
      aria-label={v.descricao}
      className="h-full w-full object-cover"
    >
      <source src={`/videos/${v.arquivo}`} type="video/mp4" />
      Seu navegador não consegue reproduzir este vídeo.
    </video>
  );
}

function Lista({ itens }: { itens: VideoSite[] }) {
  const emPe = itens.filter((v) => !ehHorizontal(v));
  const deitados = itens.filter(ehHorizontal);
  return (
    <>
      {/* Vídeos em pé: celular com 2 lado a lado e rolagem para o lado; desktop em grade */}
      {emPe.length > 0 && (
        <ul className="sem-barra -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 py-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 sm:overflow-visible sm:px-0">
          {emPe.map((v) => (
            <li key={v.arquivo} className="w-[44vw] shrink-0 snap-start sm:w-auto">
              <div className="aspect-[9/16] overflow-hidden rounded-3xl border-4 border-white bg-black shadow-[0_8px_0_0_rgb(0_0_0/0.18)]">
                <Video v={v} />
              </div>
            </li>
          ))}
        </ul>
      )}
      {/* Vídeos deitados: moldura deitada, tela cheia da largura, sem tarja preta */}
      {deitados.length > 0 && (
        <ul className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6">
          {deitados.map((v) => (
            <li key={v.arquivo}>
              <div
                style={{ aspectRatio: `${v.largura} / ${v.altura}` }}
                className="overflow-hidden rounded-3xl border-4 border-white bg-black shadow-[0_8px_0_0_rgb(0_0_0/0.18)]"
              >
                <Video v={v} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function Videos() {
  return (
    <section id="videos" aria-labelledby="titulo-videos" className={cn("relative py-20 sm:py-28", t.fundo)}>
      <Onda className={t.onda} />
      <Confete cores={["text-amarelo", "text-white", "text-primary"]} />
      <div className="relative mx-auto max-w-6xl px-5">
        <h2
          id="titulo-videos"
          className={cn("titulo-secao revelar font-display text-3xl font-bold sm:text-5xl", t.titulo, t.barra)}
        >
          Vídeos
        </h2>

        {blocos.length > 1 && (
          <nav aria-label="Vídeos por temática" className="mt-6 flex flex-wrap gap-2 sm:mt-8">
            {blocos.map((b) => (
              <a
                key={b.id}
                href={`#videos-${b.id}`}
                className="rounded-full border-2 border-white bg-white px-4 py-1.5 font-display text-sm font-bold text-primary shadow-[0_3px_0_0_rgb(0_0_0/0.18)] transition-transform hover:-translate-y-0.5 sm:text-base"
              >
                {b.titulo}
              </a>
            ))}
          </nav>
        )}

        {blocos.map((b) => {
          const primeiros = b.videos.slice(0, VISIVEIS);
          const resto = b.videos.slice(VISIVEIS);
          return (
            <div key={b.id} id={`videos-${b.id}`} className="mt-10 scroll-mt-24 sm:mt-14">
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{b.titulo}</h3>
              <div className="mt-4 sm:mt-6">
                <Lista itens={primeiros} />
              </div>
              {resto.length > 0 && (
                <details className="group mt-6">
                  <summary className="mx-auto w-fit cursor-pointer list-none rounded-full bg-amarelo px-6 py-3 font-display text-base font-bold text-primary shadow-[0_5px_0_0_rgb(0_0_0/0.2)] transition-transform hover:-translate-y-0.5 [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">Ver mais {resto.length} vídeos de {b.titulo.toLowerCase()}</span>
                    <span className="hidden group-open:inline">Mostrar menos</span>
                  </summary>
                  <div className="mt-6">
                    <Lista itens={resto} />
                  </div>
                </details>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
