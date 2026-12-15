import { videos } from "@/data/videos";

export function Videos() {
  return (
    <section id="videos" aria-labelledby="titulo-videos" className="bg-vermelho-claro py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2
          id="titulo-videos"
          className="titulo-secao revelar font-display text-3xl font-bold text-primary sm:text-5xl"
        >
          Vídeos
        </h2>

        {/* Celular: 2 vídeos lado a lado e rolagem para o lado. Desktop: os 3 na mesma linha. */}
        <div className="revelar mt-8 sm:mt-12">
          <ul className="sem-barra -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-5 px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0">
            {videos.map((v) => (
              <li key={v.arquivo} className="w-[44vw] shrink-0 snap-start sm:w-auto">
                <div className="aspect-[9/16] overflow-hidden rounded-2xl bg-background">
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
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
