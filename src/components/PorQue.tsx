import { Boxes, CreditCard, Star, Tag } from "lucide-react";
import { LINK_AVALIACOES } from "../config/empresa";
import { ICONES_VANTAGENS } from "../data/conteudo";
import { useSite } from "../data/site";
import { IconeGoogle } from "./Icones";
import { TituloSecao } from "./Revelar";

const ICONES = { star: Star, tag: Tag, card: CreditCard, boxes: Boxes };

export function PorQue() {
  const { textos: t } = useSite();
  const vantagens = [[t.vantagem1Titulo, t.vantagem1Texto], [t.vantagem2Titulo, t.vantagem2Texto], [t.vantagem3Titulo, t.vantagem3Texto], [t.vantagem4Titulo, t.vantagem4Texto]]
    .map(([titulo, texto], i) => ({ titulo, texto, icone: ICONES_VANTAGENS[i] })).filter((v) => v.titulo);
  return (
    <section id="diferenciais" aria-labelledby="dif-titulo" className="bg-preto px-5 py-14 text-white md:px-8 md:py-18">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <TituloSecao id="dif-titulo" titulo="Por que escolher a Batel" claro texto="O que os clientes mais destacam nas avaliações da loja." />
          <a href={LINK_AVALIACOES} target="_blank" rel="noopener"
             className="group inline-flex items-center gap-3 self-start rounded-md border border-white/12 px-4 py-2.5 transition-colors hover:border-white/30 md:self-auto">
            <IconeGoogle className="size-6" />
            <span className="text-sm leading-tight"><strong className="font-semibold">{t.avaliacoes ? `${t.avaliacoes} avaliações` : "Avaliações"}</strong> no Google<br />
              <span className="text-xs text-white/55 group-hover:text-white/80">Ver avaliações</span></span>
          </a>
        </div>
        <ul className="mt-10 grid gap-x-8 gap-y-7 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {vantagens.map((d) => {
            const Icone = ICONES[d.icone];
            return (
              <li key={d.titulo}>
                <Icone className="size-5 text-vermelho" strokeWidth={1.8} aria-hidden="true" />
                <h3 className="mt-3 font-titulo text-[15px] font-semibold">{d.titulo}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">{d.texto}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
