import { notFound } from "next/navigation";

import { Redirecionar } from "@/components/site/redirecionar";
import { personagens } from "@/data/personagens";
import { slugDoPersonagem } from "@/lib/personagem";

// Endereço que vai na mensagem do WhatsApp ("Quero esse"). O WhatsApp lê esta página e
// monta o cartão com a foto do personagem; quem clica no link cai direto no site.
export function generateStaticParams() {
  return personagens.map((p) => ({ slug: slugDoPersonagem(p.arquivo) }));
}

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.NODE_ENV === "production"
    ? "https://kpersonagens-m5mn.vercel.app"
    : "http://localhost:3000";

export default async function PaginaDoPersonagem({ params }: PageProps<"/p/[slug]">) {
  const { slug } = await params;
  const p = personagens.find((x) => slugDoPersonagem(x.arquivo) === slug);
  if (!p) notFound();

  const titulo = p.nome ? `${p.nome} | Kpersonagens` : "Kpersonagens | Personagens vivos para festas";
  const descricao = "Personagens vivos para festas infantis e eventos em Joinville e região.";
  const imagem = `${base}/og/${slug}.jpg`;

  // O React 19 leva estas tags para o <head>, onde o WhatsApp as lê.
  return (
    <>
      <title>{titulo}</title>
      <meta name="description" content={descricao} />
      <meta name="robots" content="noindex, follow" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Kpersonagens" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:title" content={titulo} />
      <meta property="og:description" content={descricao} />
      <meta property="og:image" content={imagem} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={p.nome ?? p.alt ?? "Personagem da Kpersonagens"} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={imagem} />
      <Redirecionar para="/#personagens" />
    </>
  );
}
