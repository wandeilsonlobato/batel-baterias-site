import { siteAtual } from "../data/site";

/** Monta o link do WhatsApp com a mensagem já escrita. O número vem da planilha. */
export function linkWhatsApp(mensagem?: string): string {
  const base = `https://wa.me/${siteAtual().textos.whatsappNumero}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}
