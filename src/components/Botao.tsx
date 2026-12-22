import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { linkWhatsApp } from "../lib/whatsapp";
import { IconeWhatsApp } from "./Icones";

type Variante = "vermelho" | "contorno-claro" | "contorno-escuro" | "verde";
const estilos: Record<Variante, string> = {
  vermelho: "bg-vermelho text-white shadow-[0_10px_24px_-10px_rgb(199_25_32/.8)] hover:bg-vermelho-2 hover:shadow-[0_14px_30px_-10px_rgb(199_25_32/.95)]",
  "contorno-claro": "border-2 border-white/80 text-white hover:bg-white hover:text-preto",
  "contorno-escuro": "border-2 border-preto text-preto hover:bg-preto hover:text-white",
  verde: "bg-[#1FA855] text-white hover:bg-[#178C46]",
};
const base =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-6 font-semibold text-[0.95rem] transition-[background-color,color,box-shadow,transform] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[.98]";

/** Abre o WhatsApp com a mensagem já escrita. */
export function BotaoWhats({ mensagem, children, variante = "vermelho", className = "", rotulo }:
  { mensagem: string; children: ReactNode; variante?: Variante; className?: string; rotulo?: string }) {
  return (
    <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener" aria-label={rotulo} className={`${base} ${estilos[variante]} ${className}`}>
      <IconeWhatsApp className="size-5 shrink-0" />
      {children}
    </a>
  );
}

export function BotaoLink({ href, children, variante = "contorno-claro", className = "", externo = false, seta = false }:
  { href: string; children: ReactNode; variante?: Variante; className?: string; externo?: boolean; seta?: boolean }) {
  return (
    <a href={href} {...(externo ? { target: "_blank", rel: "noopener" } : {})} className={`${base} ${estilos[variante]} ${className}`}>
      {children}
      {seta && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />}
    </a>
  );
}
