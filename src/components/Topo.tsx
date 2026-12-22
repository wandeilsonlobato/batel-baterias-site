import { Headset, ShieldCheck, Zap } from "lucide-react";
import { MENSAGENS } from "../config/empresa";
import { BotaoLink, BotaoWhats } from "./Botao";

const INDICADORES = [
  { Icone: ShieldCheck, texto: "Qualidade e confiança" },
  { Icone: Headset, texto: "Atendimento especializado" },
  { Icone: Zap, texto: "Agilidade no atendimento" },
];

export function Topo() {
  return (
    <section id="inicio" aria-labelledby="topo-titulo" className="relative isolate overflow-hidden bg-preto-2 text-white">
      {/* foto do carro, dissolvendo no preto à esquerda */}
      <div className="entra-carro absolute inset-y-0 right-0 -z-10 w-full md:w-[58%] [mask-image:linear-gradient(to_right,transparent,black_35%)] max-md:[mask-image:linear-gradient(to_bottom,black_30%,transparent_90%)]">
        <img src="/img/fotos/heroi.webp" alt="Sedã preto com faróis acesos em estúdio escuro" width={1200} height={1200} fetchPriority="high"
             className="size-full object-cover object-[60%_62%] max-md:opacity-35" />
      </div>
      <div className="absolute right-[12%] bottom-0 -z-10 h-1/2 w-1/3 rounded-full bg-vermelho/15 blur-[90px] max-md:hidden" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-5 pt-28 pb-12 md:px-8 md:pt-36 md:pb-16">
        <div className="max-w-xl">
          <p className="entra rotulo">Baterias automotivas em Vila Perus, São Paulo</p>
          <h1 id="topo-titulo" className="titulo entra mt-3 text-[clamp(2.1rem,1.3rem+2.6vw,3.6rem)] font-extrabold">
            Seu carro merece uma energia de confiança.
          </h1>
          <p className="entra-2 mt-5 max-w-md text-base leading-relaxed text-white/70 md:text-[17px]">
            Baterias para carro, moto, utilitário e veículos pesados, com atendimento de qualidade e condições para facilitar sua compra.
          </p>
          <div className="entra-2 mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
            <BotaoWhats mensagem={MENSAGENS.principal}>Falar com a Batel</BotaoWhats>
            <BotaoLink href="#produtos" variante="texto-claro" seta>Conhecer produtos</BotaoLink>
          </div>
        </div>
        <ul className="entra-2 mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 md:mt-16">
          {INDICADORES.map(({ Icone, texto }) => (
            <li key={texto} className="flex items-center gap-2.5 text-[13px] font-medium text-white/75">
              <Icone className="size-4.5 shrink-0 text-vermelho" strokeWidth={1.8} aria-hidden="true" />{texto}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
