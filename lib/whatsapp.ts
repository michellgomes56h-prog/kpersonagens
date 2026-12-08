export const WHATSAPP_NUMERO = "554797905314";

export function whatsappUrl(texto: string) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}

export const MENSAGEM_ORCAMENTO =
  "Olá! Vim pelo site da Kpersonagens e gostaria de pedir um orçamento.";
