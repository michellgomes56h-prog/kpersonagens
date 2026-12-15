// Temas de cor das seções: fundo, cor da onda do topo, cor do título e barrinha do título
export const temas = {
  branco: { fundo: "bg-background", onda: "text-background", titulo: "text-primary", barra: "" },
  amarelo: { fundo: "bg-amarelo", onda: "text-amarelo", titulo: "text-primary", barra: "barra-amarelo" },
  azul: { fundo: "bg-primary", onda: "text-primary", titulo: "text-white", barra: "barra-escura" },
  vermelho: { fundo: "bg-vermelho", onda: "text-vermelho", titulo: "text-white", barra: "barra-escura" },
} as const;

export type Tema = keyof typeof temas;
