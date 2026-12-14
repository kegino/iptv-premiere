/**
 * Monta o link oficial do WhatsApp do IPTV Premiere com sufixo dinâmico da palavra-chave.
 * Preserva sempre o número oficial 5562982658713 e o checkout com ref=iptvpremiere.
 */
export const WHATSAPP_PHONE = "5562982658713";
export const WHATSAPP_DISPLAY = "+55 62 98265-8713";

export const CHECKOUT_URL =
  "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=gabriel&site=iptvpremiere";

export function whatsappUrl(keyword: string = "IPTV Premiere"): string {
  const message = `Olá, gostaria de saber mais sobre ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}
