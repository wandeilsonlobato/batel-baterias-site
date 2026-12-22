import { Boxes, CreditCard, Star, Tag } from "lucide-react";
import { EMPRESA } from "../config/empresa";
import { DIFERENCIAIS } from "../data/conteudo";
import { BotaoLink } from "./Botao";
import { IconeGoogle } from "./Icones";
import { Revelar, TituloSecao } from "./Revelar";

const ICONES = { star: Star, tag: Tag, card: CreditCard, boxes: Boxes };

export function PorQue() {
  return (
    <section id="diferenciais" aria-labelledby="dif-titulo" className="relative isolate overflow-hidden bg-preto px-5 py-20 text-white md:px-8 md:py-28">
      <div className="faixas absolute -top-10 left-0 -z-10 h-40 w-[40%] -scale-x-100 opacity-30" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_320px] lg:gap-0">
        <div className="lg:pr-12">
          <TituloSecao id="dif-titulo" linha1="Por que escolher a Batel?" claro texto="O que os clientes mais destacam nas avaliações da loja." />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {DIFERENCIAIS.map((d, i) => {
              const Icone = ICONES[d.icone];
              return (
                <Revelar como="li" key={d.titulo} atraso={i * 90}
                         className="group flex flex-col items-center rounded-2xl border border-white/8 bg-gradient-to-b from-grafite-2 to-preto px-5 py-7 text-center transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-vermelho/60">
                  <Icone className="size-10 text-vermelho transition-transform duration-300 group-hover:scale-110" strokeWidth={1.8} aria-hidden="true" />
                  <h3 className="mt-5 font-titulo text-base font-bold">{d.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{d.texto}</p>
                </Revelar>
              );
            })}
          </ul>
        </div>
        <Revelar atraso={200} className="flex flex-col items-center justify-center rounded-2xl border border-white/8 bg-grafite-2/60 p-8 text-center lg:rounded-none lg:border-0 lg:border-l lg:bg-transparent lg:pl-12">
          <div className="flex items-center gap-4">
            <IconeGoogle className="size-14" />
            <p className="text-left leading-tight"><span className="font-titulo text-4xl font-black italic">{EMPRESA.avaliacoesGoogle}</span><br /><span className="text-white/70">avaliações no Google</span></p>
          </div>
          <BotaoLink href={EMPRESA.links.avaliacoes} externo variante="vermelho" className="mt-7 min-h-10! rounded-full! text-sm!">Ver avaliações</BotaoLink>
        </Revelar>
      </div>
    </section>
  );
}
