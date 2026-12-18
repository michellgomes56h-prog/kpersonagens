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
  /** Descrição da foto (texto alternativo), usada quando não há nome */
  alt?: string;
  /**
   * Medidas reais da foto. Quando informadas, o card segue a proporção original:
   * foto em pé fica em pé, foto deitada fica deitada, sem nenhum corte.
   */
  largura?: number;
  altura?: number;
  /** Ajuste fino do enquadramento (object-position) das fotos de um personagem só */
  posicao?: string;
};

export const personagens: Personagem[] = [
  { nome: "Homem-Aranha", arquivo: "homem-aranha.jpg", posicao: "30% 50%", largura: 1000, altura: 843 },
  { nome: "Homem Aranha Black", arquivo: "homem-aranha-black.jpg", posicao: "50% 50%", largura: 1000, altura: 839 },
  { nome: "Wolverine", arquivo: "wolverine.jpg", posicao: "50% 8%", largura: 562, altura: 1000 },
  { nome: "Deadpool", arquivo: "deadpool-dad-pooh.jpg", largura: 715, altura: 948 },
  { nome: "Batman e Superman", arquivo: "batman-e-superman.jpg", grupo: true, largura: 658, altura: 1000 },
  { nome: "Buzz, Bo Peep e Woody", arquivo: "buzz-bo-peep-woody.jpg", grupo: true, largura: 1000, altura: 898 },
  { nome: "Mickey e Minnie (gala)", arquivo: "minnie-e-mickey-gala.jpg", grupo: true, largura: 1000, altura: 563 },
  { nome: "Mickey e Minnie (confeiteiros)", arquivo: "mickey-chef.jpg", grupo: true, largura: 562, altura: 1000 },
  { nome: "Elsa, Ana e Olaf", arquivo: "elsa-ana-olaf.jpg", grupo: true, largura: 831, altura: 710 },
  {
    nome: "Turma da Disney (Jessie, Margarida, Pateta e Príncipe)",
    arquivo: "disney-grupo-jessie-margarida-pateta-principe.jpg",
    grupo: true,
    largura: 1000,
    altura: 598,
  },
  { nome: "Mario, Princesa Peach e Yoshi", arquivo: "mario-peach-yoshi.jpg", grupo: true, largura: 1000, altura: 1000 },
  { nome: "Marshall, Skye e Chase (Patrulha Canina)", arquivo: "patrulha-canina.jpg", grupo: true, largura: 1000, altura: 741 },
  { nome: "Papai Noel", arquivo: "papai-noel.jpg", posicao: "50% 10%", largura: 562, altura: 1000 },
  { nome: "Mamãe Noel e Papai Noel", arquivo: "mamae-noel.jpg", grupo: true, largura: 1000, altura: 668 },
  { nome: "Aurora", arquivo: "aurora.jpg", largura: 755, altura: 1000 },
  { nome: "Chiquititas", arquivo: "chiquititas.jpg", grupo: true, largura: 892, altura: 911 },
  { nome: "Emília", arquivo: "emilia.jpg", posicao: "50% 20%", largura: 694, altura: 1000 },
  // A foto mostra duas pessoas em trajes de luxo.
  { nome: "Personagem de Luxo", arquivo: "personagem-de-luxo.jpg", grupo: true, largura: 562, altura: 1000 },
  { nome: "Animador", arquivo: "mestre-de-cerimonias.jpg", largura: 715, altura: 1000 },

  // ---- Fotos novas (lotes enviados pela Keila) ----
  // Uma foto por personagem. Personagens sem `nome` ainda não tiveram o nome confirmado: ficam só com a foto e o botão.
  { nome: "Mickey e Minnie (clássicos)", arquivo: "mickey-minnie-classicos.jpg", grupo: true, largura: 562, altura: 1000 },
  { nome: "Pateta e Minnie (Natal)", arquivo: "pateta-minnie-natal.jpg", grupo: true, largura: 750, altura: 1000 },
  { nome: "Homem-Aranha e Capitão América", arquivo: "homem-aranha-capitao-america.jpg", grupo: true, largura: 750, altura: 1000 },
  { arquivo: "homem-aranha-black-spider-gwen.jpg", grupo: true, largura: 562, altura: 1000 },
  { nome: "Ladybug e Capitão América", arquivo: "ladybug-capitao-america.jpg", grupo: true, largura: 562, altura: 1000 },
  { nome: "Stitch e Angel", arquivo: "stitch-angel.jpg", grupo: true, largura: 562, altura: 1000 },
  { nome: "Sonic", arquivo: "sonic.jpg", posicao: "50% 10%", largura: 562, altura: 1000 },
  { nome: "Patrulha Canina (show)", arquivo: "patrulha-canina-show.jpg", grupo: true, largura: 1000, altura: 563 },
  { nome: "Chase, Skye, Rocky e Rubble (Patrulha Canina)", arquivo: "patrulha-canina-turma.jpg", grupo: true, largura: 1000, altura: 563 },
  { arquivo: "patrulha-canina-woody-e-amigos.jpg", grupo: true, largura: 1000, altura: 450 },
  { arquivo: "sonic-monica-woody-homem-aranha.jpg", grupo: true, largura: 450, altura: 1000 },
  { nome: "Turma de personagens", arquivo: "turma-de-personagens.jpg", grupo: true, largura: 1000, altura: 563 },
  { nome: "Ariel", arquivo: "ariel.jpg", posicao: "50% 0%", largura: 562, altura: 1000 },
  { nome: "Enid", arquivo: "enid.jpg", alt: "Enid de uniforme azul listrado e peruca loira com mechas coloridas, de braços cruzados", largura: 462, altura: 1400 },
  { nome: "Moana", arquivo: "moana.jpg", posicao: "50% 10%", largura: 562, altura: 1000 },
  { arquivo: "mirabel.jpg", posicao: "50% 5%", largura: 562, altura: 1000 },
  { nome: "Bela e a Fera", arquivo: "bela-e-fera.jpg", grupo: true, largura: 450, altura: 1000 },
  { arquivo: "bela-e-personagem-dourado.jpg", grupo: true, largura: 450, altura: 1000 },
  { arquivo: "fera-e-personagem-dourado.jpg", grupo: true, largura: 750, altura: 1000 },
  { arquivo: "palhacos.jpg", grupo: true, largura: 562, altura: 1000 },
  { nome: "Cuca", arquivo: "cuca.jpg", posicao: "50% 10%", largura: 562, altura: 1000 },
  { nome: "Cuca e amigos", arquivo: "cuca-e-amigos.jpg", grupo: true, largura: 562, altura: 1000 },
  { nome: "T-Rex", arquivo: "t-rex.jpg", posicao: "50% 15%", largura: 562, altura: 1000 },
  // Fotos 4K enviadas depois (nomes vindos dos arquivos da Keila)
  { nome: "Elsa", arquivo: "elsa.jpg", posicao: "50% 12%", largura: 560, altura: 1000 },
  { nome: "Anna", arquivo: "anna.jpg", posicao: "50% 12%", largura: 560, altura: 1000 },
  { nome: "Fada Algodão Doce", arquivo: "fada-algodao-doce.jpg", posicao: "50% 12%", largura: 561, altura: 1000 },
  { nome: "Fada Roxa", arquivo: "fada-roxa.jpg", posicao: "50% 12%", largura: 561, altura: 1000 },
  { nome: "Fada Rosa e Azul", arquivo: "fada-rosa-e-azul.jpg", posicao: "50% 12%", largura: 561, altura: 1000 },
  { nome: "Ladybug e Cat Noir", arquivo: "ladybug-e-cat-noir.jpg", grupo: true, largura: 716, altura: 1000 },
  { nome: "Baby Shark azul", arquivo: "baby-shark-azul.jpg", posicao: "50% 12%", largura: 651, altura: 1000 },
  { nome: "Baby Shark amarelo", arquivo: "baby-shark-amarelo.jpg", posicao: "50% 12%", largura: 672, altura: 1000 },
  { nome: "Rocky e Marshall (Natal)", arquivo: "rocky-e-marshall-natal.jpg", grupo: true, largura: 787, altura: 1000 },
  { nome: "Margarida", arquivo: "margarida.jpg", grupo: true, largura: 1000, altura: 979 },
  { nome: "Gatinha Gabby", arquivo: "gatinha-gabby.jpg", grupo: true, largura: 642, altura: 1000 },
  { nome: "Mickey e Minnie (safári)", arquivo: "mickey-e-minnie-safari.jpg", grupo: true, largura: 1000, altura: 988 },
  { nome: "Patrulha Canina (grupo)", arquivo: "patrulha-canina-grupo.jpg", grupo: true, largura: 1000, altura: 902 },
  { nome: "Turma do Mickey (festa)", arquivo: "turma-do-mickey-festa.jpg", grupo: true, largura: 927, altura: 1000 },
  { nome: "Festa Chapeuzinho Vermelho", arquivo: "festa-chapeuzinho-vermelho.jpg", grupo: true, largura: 1000, altura: 795 },
  { nome: "Galinha Pintadinha", arquivo: "galinha-pintadinha.jpg", grupo: true, largura: 749, altura: 1000 },
  { nome: "Doutora Brinquedos", arquivo: "doutora-brinquedos.jpg", grupo: true, largura: 560, altura: 1000 },
  { nome: "Luna", arquivo: "luna.jpg", grupo: true, largura: 749, altura: 1000 },
  { nome: "Masha e o Urso", arquivo: "masha-e-o-urso.jpg", grupo: true, largura: 741, altura: 1000 },
  { nome: "Leão Alex", arquivo: "leao-alex.jpg", grupo: true, largura: 1000, altura: 992 },
  { nome: "Super-heroínas", arquivo: "super-heroinas.jpg", grupo: true, largura: 1000, altura: 999 },
  { nome: "Flash e Supergirl", arquivo: "flash-e-supergirl.jpg", grupo: true, largura: 773, altura: 1000 },
  { nome: "Coelha da Páscoa", arquivo: "coelha-da-pascoa.jpg", posicao: "50% 12%", largura: 563, altura: 1000 },
  { nome: "Coelho da Páscoa", arquivo: "coelho-da-pascoa.jpg", posicao: "50% 12%", largura: 555, altura: 1000 },
  // Fotos enviadas depois (Patrulha Canina e Toy Story)
  { nome: "Chase", arquivo: "chase.jpg", posicao: "50% 15%", largura: 750, altura: 1000 },
  { nome: "Skye", arquivo: "skye.jpg", posicao: "50% 15%", largura: 750, altura: 1000 },
  { nome: "Chase e Skye", arquivo: "chase-e-skye.jpg", grupo: true, largura: 750, altura: 1000 },
  { nome: "Buzz, Jessie e Woody", arquivo: "toy-story-buzz-jessie-woody.jpg", grupo: true, largura: 750, altura: 1000 },
  // Fotos enviadas depois (Natal, bailarina, turma de mascotes e Rubble): proporção original, sem corte
  { arquivo: "bailarina-flocos-de-neve.jpg", alt: "Bailarina com vestido branco e estrelas prateadas, de braços erguidos", largura: 720, altura: 1600 },
  { arquivo: "soldadinho-de-natal.jpg", alt: "Soldadinho de Natal fazendo continência, com casaca branca e chapéu azul", largura: 576, altura: 1280 },
  { arquivo: "natal-casa-do-papai-noel.jpg", alt: "Elenco de Natal: bailarina, soldadinho, personagens de doces, figuras espelhadas e duende, em frente à Casa do Papai Noel", largura: 1280, altura: 575, grupo: true },
  { arquivo: "turma-de-mascotes.jpg", alt: "Turma de personagens com a equipe, posando juntos em frente a uma parede colorida", largura: 1280, altura: 576, grupo: true },
  { nome: "Rubble", arquivo: "rubble.jpg", alt: "Rubble, da Patrulha Canina, de gorro de Natal", largura: 576, altura: 1280 },
  { nome: "Mascote Feijoada do Bem", arquivo: "mascote-feijoada-do-bem.jpg", alt: "Mascote Feijoada do Bem, um feijão com chapéu de cozinheiro e avental vermelho, posando com uma convidada", largura: 960, altura: 1280 },
  { arquivo: "duende-homem-aranha-e-palhaca.jpg", alt: "Duende de cartola verde, Homem-Aranha preto e uma palhaça de peruca laranja posando em uma quadra", grupo: true, largura: 960, altura: 1280 },
  { nome: "Super-heróis", arquivo: "super-herois-turma.jpg", alt: "Turma de super-heróis: Hulk, Mulher-Aranha, Batgirl, Homem-Aranha, Capitão América, Mulher-Maravilha, Ladybug e Flash posando em frente a um painel de balões", grupo: true, largura: 1280, altura: 720 },
  { arquivo: "luigi-minecraft-capitao-lol-sonic.jpg", alt: "Luigi, personagem de Minecraft, Capitão América, boneca LOL unicórnio e Sonic posando juntos em um evento ao ar livre", grupo: true, largura: 1280, altura: 720 },
  { arquivo: "bumblebee-transformers.jpg", alt: "Bumblebee em uma sala de brinquedos, de punho erguido e olhos acesos", largura: 721, altura: 1280 },
  { arquivo: "coelha-rosa-de-pelucia.jpg", alt: "Coelha de vestido de pelúcia rosa, orelhas brancas e peruca rosa em um jardim", largura: 720, altura: 1280 },
  { arquivo: "catboy-e-tubarao-amarelo.jpg", alt: "Catboy e um tubarão amarelo de lenço de bolinhas posando em frente a um painel verde", grupo: true, largura: 899, altura: 1599 },
];
