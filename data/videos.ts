export type VideoSite = {
  /** Nome do arquivo dentro de public/videos/ */
  arquivo: string;
  /** Imagem de capa (public/videos/) mostrada antes de tocar */
  capa: string;
  /** Descrição para leitores de tela */
  descricao: string;
  largura: number;
  altura: number;
};

export const videos: VideoSite[] = [
  {
    arquivo: "evento-1.mp4",
    capa: "evento-1.jpg",
    descricao: "Vídeo: convidados dançando em fila no salão de um evento, com personagem no meio",
    largura: 464,
    altura: 832,
  },
  {
    arquivo: "evento-2.mp4",
    capa: "evento-2.jpg",
    descricao: "Vídeo: personagem dançando com convidadas na pista de um evento",
    largura: 464,
    altura: 832,
  },
  {
    arquivo: "evento-3.mp4",
    capa: "evento-3.jpg",
    descricao: "Vídeo: convidados e personagens dançando em um evento",
    largura: 576,
    altura: 1024,
  },
];
