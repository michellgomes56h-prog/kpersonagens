/** "chase-e-skye.jpg" -> "chase-e-skye" (usado no endereço /p/<slug> e em public/og/<slug>.jpg) */
export const slugDoPersonagem = (arquivo: string) => arquivo.replace(/\.[^.]+$/, "");
