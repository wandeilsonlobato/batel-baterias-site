import { WHATSAPP_NUMBER } from "../config/empresa";

/** Monta o link do WhatsApp com a mensagem já escrita. */
export function linkWhatsApp(mensagem?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}

export const enderecoCompleto = (e: { rua: string; bairro: string; cidade: string; uf: string; cep: string }) =>
  `${e.rua} — ${e.bairro}, ${e.cidade} — ${e.uf}, CEP ${e.cep}`;
