import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { useSite } from "../data/site";
import { TituloSecao } from "./Revelar";

function Item({ p, r }: { p: string; r: string }) {
  const [aberto, setAberto] = useState(false);
  const id = useId();
  return (
    <li className="border-b border-white/10">
      <h3>
        <button type="button" onClick={() => setAberto((v) => !v)} aria-expanded={aberto} aria-controls={id}
                className="flex w-full items-center justify-between gap-6 py-4 text-left text-[15px] font-medium text-white hover:text-white/80">
          {p}
          <Plus className={`size-4 shrink-0 transition-transform duration-200 ${aberto ? "rotate-45 text-vermelho" : "text-white/50"}`} aria-hidden="true" />
        </button>
      </h3>
      <div id={id} role="region" className={`grid transition-[grid-template-rows] duration-200 ease-out ${aberto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden" inert={!aberto}><p className="max-w-2xl pb-4 text-sm leading-relaxed text-white/65">{r}</p></div>
      </div>
    </li>
  );
}

export function Perguntas() {
  const { faq } = useSite();
  if (!faq.length) return null;
  return (
    <section aria-labelledby="faq-titulo" className="bg-preto px-5 py-14 md:px-8 md:py-18">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <TituloSecao id="faq-titulo" titulo="Perguntas frequentes" claro texto="Não encontrou sua dúvida? Chame no WhatsApp." />
        <ul className="border-t border-white/10">{faq.map((f) => <Item key={f.p} {...f} />)}</ul>
      </div>
    </section>
  );
}
