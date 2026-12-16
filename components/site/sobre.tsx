import { Briefcase, GraduationCap, Sparkles, Users } from "lucide-react";

import { Confete } from "@/components/site/confete";
import { Onda } from "@/components/site/onda";
import { temas } from "@/components/site/temas";
import { cn } from "@/lib/utils";

const t = temas.amarelo;

// Textos enviados pela Keila (portfólio). Não acrescentar informações que não estejam lá.
const MISSAO =
  "Proporcionar a alegria, diversão, entretenimento e muito amor com as experiências elaboradas e personalizadas em cada festa, trazendo um momento único e incrível para memória das pessoas.";

const FORMACAO = [
  "Graduação Licenciatura Plena em Educação Física",
  "Pós-graduada em Gestão de Projetos",
  "Pós-graduada em Administração e Marketing Esportivo",
];

export function Sobre() {
  return (
    <section
      id="sobre"
      aria-labelledby="titulo-sobre"
      className={cn("relative py-20 sm:py-28", t.fundo)}
    >
      <Onda className={t.onda} />
      <Confete cores={["text-primary", "text-vermelho", "text-white"]} className="[&>:nth-child(1)]:hidden" />

      <div className="relative mx-auto max-w-6xl px-5">
        <h2
          id="titulo-sobre"
          className={cn("titulo-secao revelar font-display text-3xl font-bold sm:text-5xl", t.titulo, t.barra)}
        >
          Sobre nós
        </h2>

        {/* Missão */}
        <div className="revelar mt-8 rounded-3xl bg-white p-6 shadow-[0_8px_0_0_rgb(0_0_0/0.14)] sm:mt-12 sm:p-10">
          <p className="flex items-center gap-2 font-display text-lg font-bold text-vermelho sm:text-xl">
            <Sparkles className="size-5" aria-hidden="true" />
            Nossa missão
          </p>
          <p className="mt-3 text-lg leading-relaxed text-foreground sm:text-2xl sm:leading-relaxed">
            {MISSAO}
          </p>
        </div>

        <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-5">
          {/* Diretora lúdica */}
          <div className="revelar rounded-3xl bg-primary p-6 text-white shadow-[0_8px_0_0_rgb(0_0_0/0.18)] sm:p-8 lg:col-span-3">
            <span className="inline-block -rotate-2 rounded-xl bg-vermelho px-3 py-1 font-display text-base font-bold sm:text-lg">
              Diretora Lúdica
            </span>
            <h3 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Keila de Oliveira</h3>

            <ul className="mt-5 space-y-3 text-base sm:text-lg">
              {FORMACAO.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <GraduationCap className="mt-1 size-5 shrink-0 text-amarelo" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <Briefcase className="mt-1 size-5 shrink-0 text-amarelo" aria-hidden="true" />
                <span>Empresária e proprietária da Kpersonagens Festas e Eventos</span>
              </li>
            </ul>
          </div>

          {/* Números e equipe */}
          <div className="grid gap-6 lg:col-span-2">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className="revelar -rotate-2 rounded-3xl bg-vermelho p-4 text-center text-white shadow-[0_8px_0_0_rgb(0_0_0/0.18)] sm:p-6">
                <p className="font-display text-5xl font-bold leading-none sm:text-6xl">9</p>
                <p className="mt-2 text-sm font-semibold sm:text-base">anos da Kpersonagens</p>
              </div>
              <div className="revelar rotate-2 rounded-3xl bg-white p-4 text-center shadow-[0_8px_0_0_rgb(0_0_0/0.14)] sm:p-6">
                <p className="font-display text-5xl font-bold leading-none text-primary sm:text-6xl">14</p>
                <p className="mt-2 text-sm font-semibold text-foreground sm:text-base">
                  anos coordenando colônias de férias no SESC
                </p>
              </div>
            </div>

            <div className="revelar flex items-center gap-4 rounded-3xl bg-white p-5 shadow-[0_8px_0_0_rgb(0_0_0/0.14)] sm:p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-amarelo text-foreground">
                <Users className="size-6" aria-hidden="true" />
              </span>
              <p className="text-base font-semibold text-foreground sm:text-lg">
                Equipe capacitada e treinada para cada experiência!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
