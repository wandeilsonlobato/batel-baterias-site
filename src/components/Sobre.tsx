import { Quote } from "lucide-react";
import { DEPOIMENTOS } from "../data/conteudo";
import { Revelar, TituloSecao } from "./Revelar";

export function Sobre() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <TituloSecao id="sobre-titulo" linha1="Compromisso com você" linha2="e com seu veículo." />
          <Revelar>
            <p className="mt-6 text-lg leading-relaxed text-grafite/80">
              A Baterias Batel é uma loja especializada em baterias automotivas, localizada em Vila Perus, São Paulo. Nosso objetivo é oferecer variedade, atendimento de qualidade e soluções para quem busca confiança na hora de cuidar da energia do seu veículo.
            </p>
            <dl className="mt-8 flex gap-10 border-t border-black/10 pt-6">
              <div><dt className="text-sm text-prata">Na região desde</dt><dd className="font-titulo text-4xl font-black italic">2012</dd></div>
              <div><dt className="text-sm text-prata">Avaliações no Google</dt><dd className="font-titulo text-4xl font-black italic text-vermelho">79</dd></div>
            </dl>
          </Revelar>
        </div>
        <ul className="grid gap-4">
          {DEPOIMENTOS.map((t, i) => (
            <Revelar como="li" key={t} atraso={i * 100}
                     className={`relative rounded-2xl bg-gelo p-6 pl-16 ${i === 1 ? "lg:ml-10" : ""}`}>
              <Quote className="absolute top-6 left-5 size-7 fill-vermelho text-vermelho" aria-hidden="true" />
              <blockquote className="font-titulo text-lg font-semibold leading-snug">“{t}”</blockquote>
              <p className="mt-2 text-sm text-prata">Avaliação de cliente no Google</p>
            </Revelar>
          ))}
        </ul>
      </div>
    </section>
  );
}
