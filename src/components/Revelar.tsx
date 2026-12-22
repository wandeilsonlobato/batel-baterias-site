import type { ReactNode, ElementType } from "react";

/** Contêiner simples (mantido para não mexer na estrutura dos componentes). */
export function Revelar({ children, como: Tag = "div", className = "", atraso: _a, ...resto }:
  { children: ReactNode; como?: ElementType; className?: string; atraso?: number; [k: string]: unknown }) {
  return <Tag className={className} {...resto}>{children}</Tag>;
}

/** Título de seção: traço vermelho, título discreto e texto de apoio curto. */
export function TituloSecao({ id, titulo, texto, claro = false, className = "" }:
  { id: string; titulo: string; texto?: string; claro?: boolean; className?: string }) {
  return (
    <div className={`traco ${className}`}>
      <h2 id={id} className={`titulo text-[clamp(1.6rem,1.2rem+1.2vw,2.15rem)] ${claro ? "text-white" : "text-preto"}`}>{titulo}</h2>
      {texto && <p className={`mt-3 max-w-xl text-[15px] leading-relaxed ${claro ? "text-white/65" : "text-grafite/75"}`}>{texto}</p>}
    </div>
  );
}
