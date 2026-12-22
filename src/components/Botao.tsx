import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { linkWhatsApp } from "../lib/whatsapp";
import { IconeWhatsApp } from "./Icones";

type Variante = "vermelho" | "contorno-claro" | "contorno-escuro" | "texto-claro";
const estilos: Record<Variante, string> = {
  vermelho: "bg-vermelho text-white hover:bg-vermelho-2",
  "contorno-claro": "border border-white/35 text-white hover:border-white hover:bg-white/5",
  "contorno-escuro": "border border-preto/20 text-preto hover:border-preto",
  "texto-claro": "px-1! text-white/85 hover:text-white",
};
const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-semibold transition-colors duration-200";

/** Abre o WhatsApp com a mensagem já escrita. */
export function BotaoWhats({ mensagem, children, variante = "vermelho", className = "", rotulo }:
  { mensagem: string; children: ReactNode; variante?: Variante; className?: string; rotulo?: string }) {
  return (
    <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener" aria-label={rotulo} className={`${base} ${estilos[variante]} ${className}`}>
      <IconeWhatsApp className="size-4 shrink-0" />
      {children}
    </a>
  );
}

export function BotaoLink({ href, children, variante = "contorno-claro", className = "", externo = false, seta = false }:
  { href: string; children: ReactNode; variante?: Variante; className?: string; externo?: boolean; seta?: boolean }) {
  return (
    <a href={href} {...(externo ? { target: "_blank", rel: "noopener" } : {})} className={`${base} ${estilos[variante]} ${className}`}>
      {children}
      {seta && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />}
    </a>
  );
}
