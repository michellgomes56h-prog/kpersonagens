import { Confete } from "@/components/site/confete";
import { Onda } from "@/components/site/onda";
import { temas } from "@/components/site/temas";
import { ehHorizontal, videos } from "@/data/videos";
import { cn } from "@/lib/utils";

const t = temas.vermelho;

const emPe = videos.filter((v) => !ehHorizontal(v));
const deitados = videos.filter(ehHorizontal);

function Video({ v }: { v: (typeof videos)[number] }) {
  return (
    <video
      controls
      playsInline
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

        {/* Vídeos em pé: celular com 2 lado a lado e rolagem para o lado; desktop em grade */}
        <div className="revelar mt-8 sm:mt-12">
          <ul className="sem-barra -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 py-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 sm:overflow-visible sm:px-0">
            {emPe.map((v) => (
              <li key={v.arquivo} className="w-[44vw] shrink-0 snap-start sm:w-auto">
                <div className="aspect-[9/16] overflow-hidden rounded-3xl border-4 border-white bg-black shadow-[0_8px_0_0_rgb(0_0_0/0.18)]">
                  <Video v={v} />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Vídeos deitados: moldura deitada, tela cheia da largura, sem tarja preta */}
        {deitados.length > 0 && (
          <ul className="revelar mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6">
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
      </div>
    </section>
  );
}
