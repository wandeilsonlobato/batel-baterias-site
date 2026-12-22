import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { FAQ } from "../data/conteudo";
import { Revelar } from "./Revelar";

function Item({ p, r }: { p: string; r: string }) {
  const [aberto, setAberto] = useState(false);
  const id = useId();
  return (
    <li className={`rounded-xl border transition-colors duration-300 ${aberto ? "border-vermelho/60 bg-white/[.04]" : "border-white/10 hover:border-white/25"}`}>
      <h3>
        <button type="button" onClick={() => setAberto((v) => !v)} aria-expanded={aberto} aria-controls={id}
                className="flex w-full items-center justify-between gap-6 px-5 py-4 text-left font-medium text-white md:text-lg">
          {p}
          <Plus className={`size-5 shrink-0 transition-transform duration-300 ${aberto ? "rotate-45 text-vermelho" : "text-white/70"}`} aria-hidden="true" />
        </button>
      </h3>
      <div id={id} role="region" className={`grid transition-[grid-template-rows] duration-300 ease-out ${aberto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden" inert={!aberto}><p className="px-5 pb-5 leading-relaxed text-white/70">{r}</p></div>
      </div>
    </li>
  );
}

export function Perguntas() {
  return (
    <section aria-labelledby="faq-titulo" className="bg-preto px-5 py-20 md:px-8 md:py-24">
      <Revelar className="mx-auto max-w-5xl rounded-3xl border border-white/8 bg-gradient-to-b from-grafite-2 to-preto p-6 md:p-10">
        <h2 id="faq-titulo" className="titulo text-2xl text-white md:text-3xl">Perguntas frequentes</h2>
        <ul className="mt-6 grid gap-3">{FAQ.map((f) => <Item key={f.p} {...f} />)}</ul>
      </Revelar>
    </section>
  );
}
