export type Personagem = {
  nome: string;
  /** Nome exato do arquivo dentro de public/personagens/ */
  arquivo: string;
  /**
   * true quando a foto mostra duas ou mais pessoas/personagens:
   * a foto aparece inteira (object-contain sobre #F3F4F7), sem corte.
   */
  grupo?: boolean;
  /** Ajuste fino do enquadramento (object-position) das fotos de um personagem só */
  posicao?: string;
};

export const personagens: Personagem[] = [
  { nome: "Homem-Aranha", arquivo: "homem-aranha.jpg", posicao: "30% 50%" },
  { nome: "Homem Aranha Black", arquivo: "homem-aranha-black.jpg", posicao: "50% 50%" },
  { nome: "Wolverine", arquivo: "wolverine.jpg" },
  { nome: "Deadpool", arquivo: "deadpool-dad-pooh.jpg" },
  { nome: "Batman e Superman", arquivo: "batman-e-superman.jpg", grupo: true },
  { nome: "Buzz, Bo Peep e Woody", arquivo: "buzz-bo-peep-woody.jpg", grupo: true },
  { nome: "Mickey e Minnie (gala)", arquivo: "minnie-e-mickey-gala.jpg", grupo: true },
  { nome: "Mickey e Minnie (confeiteiros)", arquivo: "mickey-chef.jpg", grupo: true },
  { nome: "Elsa, Ana e Olaf", arquivo: "elsa-ana-olaf.jpg", grupo: true },
  {
    nome: "Turma da Disney (Jessie, Margarida, Pateta e Príncipe)",
    arquivo: "disney-grupo-jessie-margarida-pateta-principe.jpg",
    grupo: true,
  },
  { nome: "Mario, Princesa Peach e Yoshi", arquivo: "mario-peach-yoshi.jpg", grupo: true },
  { nome: "Marshall, Skye e Chase (Patrulha Canina)", arquivo: "patrulha-canina.jpg", grupo: true },
  { nome: "Papai Noel", arquivo: "papai-noel.jpg" },
  { nome: "Mamãe Noel e Papai Noel", arquivo: "mamae-noel.jpg", grupo: true },
  { nome: "Aurora", arquivo: "aurora.jpg" },
  // ATENÇÃO: chiquinha.jpg hoje mostra o trio Mario, Peach e Yoshi (grupo).
  // Quando a foto certa da Chiquinha chegar, troque o arquivo e remova "grupo".
  { nome: "Chiquinha", arquivo: "chiquinha.jpg", grupo: true },
  { nome: "Chiquititas", arquivo: "chiquititas.jpg", grupo: true },
  { nome: "Emília", arquivo: "emilia.jpg" },
  // A foto mostra duas pessoas em trajes de luxo.
  { nome: "Personagem de Luxo", arquivo: "personagem-de-luxo.jpg", grupo: true },
  { nome: "Animador", arquivo: "mestre-de-cerimonias.jpg" },
];
