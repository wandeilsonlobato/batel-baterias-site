import { useEffect, useRef, type ReactNode, type ElementType } from "react";

/** Mostra o conteúdo com um leve deslize quando entra na tela. */
export function Revelar({ children, como: Tag = "div", className = "", atraso = 0, ...resto }:
  { children: ReactNode; como?: ElementType; className?: string; atraso?: number; [k: string]: unknown }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("visivel"); obs.disconnect(); }
    }, { rootMargin: "0px 0px -8% 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`revelar ${className}`} style={atraso ? { transitionDelay: `${atraso}ms` } : undefined} {...resto}>
      {children}
    </Tag>
  );
}

/** Título de seção: traço vermelho, primeira linha na cor do fundo, segunda em vermelho (como na referência). */
export function TituloSecao({ id, linha1, linha2, texto, claro = false, className = "" }:
  { id: string; linha1: string; linha2?: string; texto?: string; claro?: boolean; className?: string }) {
  return (
    <Revelar className={`traco ${className}`}>
      <h2 id={id} className={`titulo text-[clamp(1.8rem,1.1rem+2.6vw,3rem)] ${claro ? "text-white" : "text-preto"}`}>
        {linha1}{linha2 && <><br /><span className="text-vermelho">{linha2}</span></>}
      </h2>
      {texto && <p className={`mt-4 max-w-2xl text-lg ${claro ? "text-white/70" : "text-grafite/80"}`}>{texto}</p>}
    </Revelar>
  );
}
