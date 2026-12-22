import { Headset, ShieldCheck, Zap } from "lucide-react";
import { MENSAGENS } from "../config/empresa";
import { BotaoLink, BotaoWhats } from "./Botao";

const INDICADORES = [
  { Icone: ShieldCheck, texto: ["Qualidade", "e Confiança"] },
  { Icone: Headset, texto: ["Atendimento", "Especializado"] },
  { Icone: Zap, texto: ["Agilidade no", "Atendimento"] },
];

export function Topo() {
  return (
    <section id="inicio" aria-labelledby="topo-titulo" className="relative isolate overflow-hidden bg-preto-2 text-white">
      {/* brilho vermelho atrás do carro */}
      <div className="absolute top-[18%] right-[-10%] -z-10 size-[42rem] rounded-full bg-vermelho/35 blur-[120px] md:right-[5%]" aria-hidden="true" />
      {/* foto do carro, se dissolvendo no preto */}
      <div className="entra-carro absolute inset-y-0 right-0 -z-10 w-full md:w-[62%] [mask-image:linear-gradient(to_right,transparent,black_30%)] max-md:[mask-image:linear-gradient(to_bottom,black_40%,transparent_95%)]">
        <img src="/img/fotos/heroi.webp" alt="Sedã preto com faróis acesos em estúdio escuro" width={1200} height={1200} fetchPriority="high"
             className="size-full object-cover object-[60%_60%] opacity-90 max-md:opacity-45" />
      </div>
      {/* faixas diagonais do logotipo */}
      <div className="faixas absolute right-0 bottom-0 -z-10 hidden h-40 w-[48%] opacity-70 md:block" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 pt-36 pb-16 md:px-8 md:pt-44 md:pb-20 lg:min-h-[94vh] lg:pt-48">
        <div className="max-w-2xl">
          <p className="entra inline-flex rounded-full bg-vermelho px-3.5 py-1 text-xs font-bold tracking-wide uppercase">Baterias automotivas</p>
          <h1 id="topo-titulo" className="titulo entra mt-5 text-[clamp(2.6rem,1.2rem+5.2vw,5.2rem)] [text-shadow:0_4px_30px_rgb(0_0_0/.5)]">
            Seu carro merece uma energia de <span className="text-vermelho">confiança.</span>
          </h1>
          <p className="entra-2 mt-6 max-w-lg text-lg leading-relaxed text-white/80 md:text-xl">
            Na Baterias Batel, você encontra soluções em baterias automotivas com atendimento de qualidade e condições para facilitar sua compra.
          </p>
          <div className="entra-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <BotaoWhats mensagem={MENSAGENS.principal}>Falar com a Batel</BotaoWhats>
            <BotaoLink href="#produtos" seta>Conhecer Produtos</BotaoLink>
          </div>
        </div>
        <ul className="entra-3 mt-14 flex flex-wrap gap-x-10 gap-y-5 md:mt-20">
          {INDICADORES.map(({ Icone, texto }) => (
            <li key={texto[0]} className="flex items-center gap-3">
              <Icone className="size-9 shrink-0 text-white" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-sm leading-tight font-semibold text-white/90">{texto[0]}<br />{texto[1]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
