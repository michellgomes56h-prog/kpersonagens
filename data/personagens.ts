export type Personagem = {
  /** Só quando o nome é conhecido (vem da própria Keila). Sem nome: o card mostra só a foto e o botão. */
  nome?: string;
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
  { nome: "Chiquititas", arquivo: "chiquititas.jpg", grupo: true },
  { nome: "Emília", arquivo: "emilia.jpg", posicao: "50% 20%" },
  // A foto mostra duas pessoas em trajes de luxo.
  { nome: "Personagem de Luxo", arquivo: "personagem-de-luxo.jpg", grupo: true },
  { nome: "Animador", arquivo: "mestre-de-cerimonias.jpg" },

  // ---- Fotos novas (lotes enviados pela Keila) ----
  // Uma foto por personagem. Personagens sem `nome` ainda não tiveram o nome confirmado: ficam só com a foto e o botão.
  { nome: "Mickey e Minnie (clássicos)", arquivo: "mickey-minnie-classicos.jpg", grupo: true },
  { nome: "Pateta e Minnie (Natal)", arquivo: "pateta-minnie-natal.jpg", grupo: true },
  { nome: "Homem-Aranha e Capitão América", arquivo: "homem-aranha-capitao-america.jpg", grupo: true },
  { arquivo: "homem-aranha-black-spider-gwen.jpg", grupo: true },
  { nome: "Ladybug e Capitão América", arquivo: "ladybug-capitao-america.jpg", grupo: true },
  { nome: "Stitch e Angel", arquivo: "stitch-angel.jpg", grupo: true },
  { nome: "Sonic", arquivo: "sonic.jpg", posicao: "50% 10%" },
  { nome: "Patrulha Canina (show)", arquivo: "patrulha-canina-show.jpg", grupo: true },
  { nome: "Chase, Skye, Rocky e Rubble (Patrulha Canina)", arquivo: "patrulha-canina-turma.jpg", grupo: true },
  { arquivo: "patrulha-canina-woody-e-amigos.jpg", grupo: true },
  { arquivo: "sonic-monica-woody-homem-aranha.jpg", grupo: true },
  { nome: "Turma de personagens", arquivo: "turma-de-personagens.jpg", grupo: true },
  { nome: "Ariel", arquivo: "ariel.jpg", posicao: "50% 0%" },
  { nome: "Moana", arquivo: "moana.jpg", posicao: "50% 10%" },
  { arquivo: "mirabel.jpg", posicao: "50% 5%" },
  { nome: "Bela e a Fera", arquivo: "bela-e-fera.jpg", grupo: true },
  { arquivo: "bela-e-personagem-dourado.jpg", grupo: true },
  { arquivo: "fera-e-personagem-dourado.jpg", grupo: true },
  { arquivo: "palhacos.jpg", grupo: true },
  { nome: "Cuca", arquivo: "cuca.jpg", posicao: "50% 10%" },
  { nome: "Cuca e amigos", arquivo: "cuca-e-amigos.jpg", grupo: true },
  { nome: "T-Rex", arquivo: "t-rex.jpg", posicao: "50% 15%" },
  // Fotos 4K enviadas depois (nomes vindos dos arquivos da Keila)
  { nome: "Elsa", arquivo: "elsa.jpg", posicao: "50% 12%" },
  { nome: "Anna", arquivo: "anna.jpg", posicao: "50% 12%" },
  { nome: "Fada Algodão Doce", arquivo: "fada-algodao-doce.jpg", posicao: "50% 12%" },
  { nome: "Fada Roxa", arquivo: "fada-roxa.jpg", posicao: "50% 12%" },
  { nome: "Fada Rosa e Azul", arquivo: "fada-rosa-e-azul.jpg", posicao: "50% 12%" },
  { nome: "Ladybug e Cat Noir", arquivo: "ladybug-e-cat-noir.jpg", grupo: true },
  { nome: "Baby Shark azul", arquivo: "baby-shark-azul.jpg", posicao: "50% 12%" },
  { nome: "Baby Shark amarelo", arquivo: "baby-shark-amarelo.jpg", posicao: "50% 12%" },
  { nome: "Rocky e Marshall (Natal)", arquivo: "rocky-e-marshall-natal.jpg", grupo: true },
  { nome: "Margarida", arquivo: "margarida.jpg", grupo: true },
  { nome: "Gatinha Gabby", arquivo: "gatinha-gabby.jpg", grupo: true },
  { nome: "Mickey e Minnie (safári)", arquivo: "mickey-e-minnie-safari.jpg", grupo: true },
  { nome: "Patrulha Canina (grupo)", arquivo: "patrulha-canina-grupo.jpg", grupo: true },
  { nome: "Turma do Mickey (festa)", arquivo: "turma-do-mickey-festa.jpg", grupo: true },
  { nome: "Wandinha e Enid", arquivo: "wandinha-e-enid.jpg", grupo: true },
  { nome: "Festa Chapeuzinho Vermelho", arquivo: "festa-chapeuzinho-vermelho.jpg", grupo: true },
  { nome: "Galinha Pintadinha", arquivo: "galinha-pintadinha.jpg", grupo: true },
  { nome: "Doutora Brinquedos", arquivo: "doutora-brinquedos.jpg", grupo: true },
  { nome: "Luna", arquivo: "luna.jpg", grupo: true },
  { nome: "Masha e o Urso", arquivo: "masha-e-o-urso.jpg", grupo: true },
  { nome: "Leão Alex", arquivo: "leao-alex.jpg", grupo: true },
  { nome: "Super-heroínas", arquivo: "super-heroinas.jpg", grupo: true },
  { nome: "Flash e Supergirl", arquivo: "flash-e-supergirl.jpg", grupo: true },
  { nome: "Coelha da Páscoa", arquivo: "coelha-da-pascoa.jpg", posicao: "50% 12%" },
  { nome: "Coelho da Páscoa", arquivo: "coelho-da-pascoa.jpg", posicao: "50% 12%" },
  // Fotos enviadas depois (Patrulha Canina e Toy Story)
  { nome: "Chase", arquivo: "chase.jpg", posicao: "50% 15%" },
  { nome: "Skye", arquivo: "skye.jpg", posicao: "50% 15%" },
  { nome: "Chase e Skye", arquivo: "chase-e-skye.jpg", grupo: true },
  { nome: "Buzz, Jessie e Woody", arquivo: "toy-story-buzz-jessie-woody.jpg", grupo: true },
];
