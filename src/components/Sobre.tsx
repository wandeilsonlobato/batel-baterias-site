import { LINK_AVALIACOES } from "../config/empresa";
import { useSite } from "../data/site";
import { IconeGoogle } from "./Icones";
import { TituloSecao } from "./Revelar";

export function Sobre() {
  const { textos: t, depoimentos } = useSite();
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="bg-white px-5 py-14 md:px-8 md:py-18">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <TituloSecao id="sobre-titulo" titulo={t.sobreTitulo} />
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed whitespace-pre-line text-grafite/80">
            {t.sobreTexto}
          </p>
          <dl className="mt-6 flex gap-10 text-sm">
            {t.desde && <div><dt className="text-xs text-prata">Na região desde</dt><dd className="mt-0.5 font-titulo text-2xl font-bold">{t.desde}</dd></div>}
            {t.avaliacoes && <div><dt className="text-xs text-prata">Avaliações no Google</dt><dd className="mt-0.5 font-titulo text-2xl font-bold">{t.avaliacoes}</dd></div>}
          </dl>
        </div>
        <div>
          <h3 className="flex items-center gap-2 text-[13px] font-semibold text-grafite"><IconeGoogle className="size-4" />O que dizem no Google</h3>
          <ul className="mt-4 divide-y divide-black/8 border-y border-black/8">
            {depoimentos.map((d) => (
              <li key={d} className="py-4">
                <blockquote className="text-[15px] leading-relaxed text-preto">“{d}”</blockquote>
                <p className="mt-1.5 text-xs text-prata">Cliente da Batel, avaliação no Google</p>
              </li>
            ))}
          </ul>
          <a href={LINK_AVALIACOES} target="_blank" rel="noopener" className="mt-4 inline-block text-[13px] font-semibold text-preto underline-offset-4 hover:text-vermelho hover:underline">
            Ler todas as avaliações
          </a>
        </div>
      </div>
    </section>
  );
}
