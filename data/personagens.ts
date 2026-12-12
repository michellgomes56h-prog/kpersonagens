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
  { nome: "Wolverine", arquivo: "wolverine.jpg", posicao: "50% 8%" },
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
  { nome: "Papai Noel", arquivo: "papai-noel.jpg", posicao: "50% 10%" },
  { nome: "Mamãe Noel e Papai Noel", arquivo: "mamae-noel.jpg", grupo: true },
  { nome: "Aurora", arquivo: "aurora.jpg" },
  // ATENÇÃO: chiquinha.jpg hoje mostra o trio Mario, Peach e Yoshi (grupo).
  // Quando a foto certa da Chiquinha chegar, troque o arquivo e remova "grupo".
  { nome: "Chiquinha", arquivo: "chiquinha.jpg", grupo: true },
  { nome: "Chiquititas", arquivo: "chiquititas.jpg", grupo: true },
  { nome: "Emília", arquivo: "emilia.jpg", posicao: "50% 20%" },
  // A foto mostra duas pessoas em trajes de luxo.
  { nome: "Personagem de Luxo", arquivo: "personagem-de-luxo.jpg", grupo: true },
  { nome: "Animador", arquivo: "mestre-de-cerimonias.jpg" },

  // ---- Fotos novas (lotes enviados pela Keila) ----
  // Uma foto por personagem. Nomes inferidos pelas fotos: confirmar com a Keila os marcados com (?).
  { nome: "Mickey e Minnie (clássicos)", arquivo: "mickey-minnie-classicos.jpg", grupo: true },
  { nome: "Pateta e Minnie (Natal)", arquivo: "pateta-minnie-natal.jpg", grupo: true },
  { nome: "Homem-Aranha e Capitão América", arquivo: "homem-aranha-capitao-america.jpg", grupo: true },
  { nome: "Homem Aranha Black e Spider-Gwen", arquivo: "homem-aranha-black-spider-gwen.jpg", grupo: true }, // (?)
  { nome: "Ladybug e Capitão América", arquivo: "ladybug-capitao-america.jpg", grupo: true },
  { nome: "Stitch e Angel", arquivo: "stitch-angel.jpg", grupo: true },
  { nome: "Sonic", arquivo: "sonic.jpg", posicao: "50% 10%" },
  { nome: "Patrulha Canina (show)", arquivo: "patrulha-canina-show.jpg", grupo: true },
  { nome: "Chase, Skye, Rocky e Rubble (Patrulha Canina)", arquivo: "patrulha-canina-turma.jpg", grupo: true },
  { nome: "Patrulha Canina, Woody e amigos", arquivo: "patrulha-canina-woody-e-amigos.jpg", grupo: true }, // (?)
  { nome: "Sonic, Mônica, Woody e Homem-Aranha", arquivo: "sonic-monica-woody-homem-aranha.jpg", grupo: true }, // (?)
  { nome: "Turma de personagens", arquivo: "turma-de-personagens.jpg", grupo: true },
  { nome: "Ariel", arquivo: "ariel.jpg", posicao: "50% 0%" },
  { nome: "Moana", arquivo: "moana.jpg", posicao: "50% 10%" },
  { nome: "Mirabel", arquivo: "mirabel.jpg", posicao: "50% 5%" }, // (?)
  { nome: "Bela e a Fera", arquivo: "bela-e-fera.jpg", grupo: true },
  { nome: "Bela e personagem dourado", arquivo: "bela-e-personagem-dourado.jpg", grupo: true }, // (?)
  { nome: "A Fera e personagem dourado", arquivo: "fera-e-personagem-dourado.jpg", grupo: true }, // (?)
  { nome: "Dupla de palhaços", arquivo: "palhacos.jpg", grupo: true }, // (?)
  { nome: "Cuca", arquivo: "cuca.jpg", posicao: "50% 10%" },
  { nome: "Cuca e amigos", arquivo: "cuca-e-amigos.jpg", grupo: true },
  { nome: "T-Rex", arquivo: "t-rex.jpg", posicao: "50% 15%" },
];

/** Nomes sem repetição, para o select do formulário (um personagem pode ter várias fotos). */
export const nomesPersonagens = [...new Set(personagens.map((p) => p.nome))];
