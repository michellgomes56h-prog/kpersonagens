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

// Vídeos horizontais aparecem inteiros (sem corte) dentro da moldura vertical.
export const ehHorizontal = (v: VideoSite) => v.largura > v.altura;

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
  {
    arquivo: "evento-4.mp4",
    capa: "evento-4.jpg",
    descricao: "Vídeo: coelho da Páscoa e animadora recebendo as crianças em um shopping",
    largura: 480,
    altura: 848,
  },
  {
    arquivo: "evento-5.mp4",
    capa: "evento-5.jpg",
    descricao: "Vídeo: Hulk gigante em um evento",
    largura: 576,
    altura: 1024,
  },
  {
    arquivo: "evento-6.mp4",
    capa: "evento-6.jpg",
    descricao: "Vídeo: Mickey, Minnie, Margarida e Pateta se apresentando em uma festa infantil",
    largura: 850,
    altura: 478,
  },
  {
    arquivo: "evento-7.mp4",
    capa: "evento-7.jpg",
    descricao: "Vídeo: Mario, Yoshi e Luigi recebendo as crianças em uma festa",
    largura: 576,
    altura: 1024,
  },
  {
    arquivo: "evento-8.mp4",
    capa: "evento-8.jpg",
    descricao: "Vídeo: Chase e Skye recebendo as crianças em frente à mesa de doces de uma festa",
    largura: 576,
    altura: 768,
  },
  {
    arquivo: "evento-9.mp4",
    capa: "evento-9.jpg",
    descricao: "Vídeo: Chase brincando com as crianças em um espaço de festas",
    largura: 478,
    altura: 848,
  },
  {
    arquivo: "evento-10.mp4",
    capa: "evento-10.jpg",
    descricao: "Vídeo: Chase e Skye dançando com as crianças em uma festa",
    largura: 478,
    altura: 850,
  },
  {
    arquivo: "evento-11.mp4",
    capa: "evento-11.jpg",
    descricao: "Vídeo: Chase e Skye se apresentando em uma festa infantil",
    largura: 478,
    altura: 850,
  },
  {
    arquivo: "evento-12.mp4",
    capa: "evento-12.jpg",
    descricao: "Vídeo: Chase e Skye brincando com as crianças em uma festa",
    largura: 478,
    altura: 850,
  },
  {
    arquivo: "evento-13.mp4",
    capa: "evento-13.jpg",
    descricao: "Vídeo: show de Natal no palco, com Mickey, Minnie e outros personagens e crianças na plateia",
    largura: 848,
    altura: 478,
  },
  {
    arquivo: "evento-14.mp4",
    capa: "evento-14.jpg",
    descricao: "Vídeo: mascote Feijoada do Bem dançando com os convidados no meio do evento",
    largura: 576,
    altura: 1024,
  },
  {
    arquivo: "evento-15.mp4",
    capa: "evento-15.jpg",
    descricao: "Vídeo: mascote Feijoada do Bem dançando em frente ao palco",
    largura: 464,
    altura: 832,
  },
  {
    arquivo: "evento-16.mp4",
    capa: "evento-16.jpg",
    descricao: "Vídeo: mascote Feijoada do Bem dançando e brincando com uma convidada",
    largura: 576,
    altura: 1024,
  },
  {
    arquivo: "evento-17.mp4",
    capa: "evento-17.jpg",
    descricao: "Vídeo: mascote Feijoada do Bem dançando em meio à fumaça e ao confete no palco",
    largura: 576,
    altura: 1024,
  },
  {
    arquivo: "evento-18.mp4",
    capa: "evento-18.jpg",
    descricao: "Vídeo: mascote Feijoada do Bem animando o evento no salão, com palco ao fundo",
    largura: 576,
    altura: 1024,
  },
  {
    arquivo: "evento-19.mp4",
    capa: "evento-19.jpg",
    descricao: "Vídeo: Ariel, a pequena sereia, animando uma festa com os convidados",
    largura: 478,
    altura: 850,
  },
  {
    arquivo: "evento-20.mp4",
    capa: "evento-20.jpg",
    descricao: "Vídeo: personagens dançando com os convidados em uma festa com globo de luz",
    largura: 478,
    altura: 850,
  },
  {
    arquivo: "evento-21.mp4",
    capa: "evento-21.jpg",
    descricao: "Vídeo: palhaço, Homem-Aranha e outros personagens dançando com os convidados em uma festa",
    largura: 478,
    altura: 850,
  },
  {
    arquivo: "evento-22.mp4",
    capa: "evento-22.jpg",
    descricao: "Vídeo: personagens e convidados dançando juntos na pista de uma festa",
    largura: 478,
    altura: 850,
  },
  {
    arquivo: "evento-23.mp4",
    capa: "evento-23.jpg",
    descricao: "Vídeo: Deadpool dançando em uma pista de led iluminada",
    largura: 478,
    altura: 850,
  },
  {
    arquivo: "evento-24.mp4",
    capa: "evento-24.jpg",
    descricao: "Vídeo: personagem espelhado dourado se apresentando em um evento",
    largura: 478,
    altura: 850,
  },
  {
    arquivo: "evento-25.mp4",
    capa: "evento-25.jpg",
    descricao: "Vídeo: brincadeira de arremesso em uma área de recreação, com um participante jogando",
    largura: 478,
    altura: 850,
  },
  {
    arquivo: "evento-26.mp4",
    capa: "evento-26.jpg",
    descricao: "Vídeo: Mônica e Cebolinha animando uma festa infantil com as crianças",
    largura: 480,
    altura: 848,
  },
  {
    arquivo: "evento-27.mp4",
    capa: "evento-27.jpg",
    descricao: "Vídeo: apresentação completa de Mônica e Cebolinha em uma festa infantil",
    largura: 480,
    altura: 848,
  },
  {
    arquivo: "evento-28.mp4",
    capa: "evento-28.jpg",
    descricao: "Vídeo: crianças brincando de roda em um gramado, com a equipe de recreação",
    largura: 848,
    altura: 426,
  },
];
