export type FotoGaleria = {
  /** Nome do arquivo dentro de public/galeria/ */
  arquivo: string;
  alt: string;
  largura: number;
  altura: number;
};

export const fotosRecreacao: FotoGaleria[] = [
  { arquivo: "gincana-1.jpg", alt: "Crianças brincando na gincana", largura: 1200, altura: 675 },
  { arquivo: "gincana-2.jpg", alt: "Crianças brincando na gincana", largura: 1200, altura: 675 },
  { arquivo: "gincana-3.jpg", alt: "Crianças brincando na gincana", largura: 1200, altura: 675 },
  { arquivo: "gincana-4.jpg", alt: "Crianças brincando na gincana", largura: 1200, altura: 675 },
  { arquivo: "oficina-1.jpg", alt: "Crianças fazendo uma atividade de oficina", largura: 1200, altura: 675 },
  { arquivo: "oficina-2.jpg", alt: "Crianças sorrindo durante a oficina", largura: 1200, altura: 675 },
  { arquivo: "oficina-3.jpg", alt: "Crianças sorrindo durante a oficina", largura: 1200, altura: 675 },
  { arquivo: "oficina-4.jpg", alt: "Crianças fazendo uma atividade de oficina", largura: 675, altura: 1200 },
  { arquivo: "oficina-5.jpg", alt: "Criança concentrada em uma atividade de oficina", largura: 900, altura: 1200 },
  { arquivo: "pintura-cogumelo.jpg", alt: "Pintura de cogumelo no braço de uma criança", largura: 903, altura: 1200 },
  { arquivo: "piscina.jpg", alt: "Crianças brincando na piscina durante a festa", largura: 675, altura: 1200 },
  { arquivo: "festa-dinossauro.jpg", alt: "Crianças sentadas em uma festa com tema de dinossauro", largura: 1200, altura: 675 },
  { arquivo: "festa-brincadeira-1.jpg", alt: "Mulher brincando com uma criança em uma festa infantil", largura: 675, altura: 1200 },
  { arquivo: "festa-brincadeira-2.jpg", alt: "Mulher brincando com uma criança em uma mesinha de festa infantil", largura: 675, altura: 1200 },
];

export const fotosShows: FotoGaleria[] = [
  { arquivo: "evento-grupo.jpg", alt: "Convidados de um evento posando para foto com dois personagens no chão, em frente ao palco", largura: 1200, altura: 900 },
  { arquivo: "evento-palco.jpg", alt: "Personagem de máscara e roupa vermelha e amarela se apresentando no palco, ao lado de um cantor com violão", largura: 900, altura: 1200 },
  { arquivo: "show-patrulha-canina.jpg", alt: "Show da Patrulha Canina com crianças fantasiadas na plateia", largura: 1200, altura: 675 },
  { arquivo: "natal-1.jpg", alt: "Show de Natal no palco, com personagens e crianças na plateia", largura: 675, altura: 1200 },
  { arquivo: "natal-2.jpg", alt: "Show de Natal no palco, com personagens e crianças na plateia", largura: 675, altura: 1200 },
  { arquivo: "natal-3.jpg", alt: "Show de Natal no palco, com personagens e crianças na plateia", largura: 675, altura: 1200 },
  { arquivo: "natal-4.jpg", alt: "Show de Natal no palco, com personagens e crianças na plateia", largura: 675, altura: 1200 },
  { arquivo: "natal-5.jpg", alt: "Show de Natal no palco, com personagens e crianças na plateia", largura: 675, altura: 1200 },
  { arquivo: "natal-6.jpg", alt: "Show de Natal no palco, com personagens e crianças na plateia", largura: 675, altura: 1200 },
];
