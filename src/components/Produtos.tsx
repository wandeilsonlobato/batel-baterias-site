import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { MENSAGENS } from "../config/empresa";
import { CATEGORIAS, doCategoria, nomeProduto, type CategoriaId, type Produto } from "../data/produtos";
import { BotaoWhats } from "./Botao";
import { Revelar, TituloSecao } from "./Revelar";

const POR_PAGINA = 8;
const FOTO: Record<CategoriaId, string> = {
  carro: "/img/fotos/card-carro.webp", moto: "/img/fotos/card-moto.webp",
  utilitario: "/img/fotos/card-van.webp", pesado: "/img/fotos/card-caminhao.webp",
};
const NOME: Record<CategoriaId, string> = { carro: "Automotivas", moto: "Motocicletas", utilitario: "Utilitários", pesado: "Veículos Pesados" };

function CartaoCategoria({ id, ativo, aoVer }: { id: CategoriaId; ativo: boolean; aoVer: () => void }) {
  const c = CATEGORIAS.find((x) => x.id === id)!;
  const total = doCategoria(id).length;
  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_-18px_rgb(23_21_21/.35)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-20px_rgb(23_21_21/.45)] ${ativo ? "ring-2 ring-vermelho" : ""}`}>
      <div className="relative aspect-[4/3] overflow-hidden bg-grafite">
        <img src={FOTO[id]} alt="" loading="lazy" decoding="async" width={800} height={600}
             className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-vermelho transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
      </div>
      <div className="flex flex-1 flex-col items-center gap-1 p-5 text-center">
        <h3 className="font-titulo text-lg font-bold">{NOME[id]}</h3>
        <p className="text-sm text-grafite/70">{total} modelos de bateria</p>
        <p className="mt-1 flex-1 text-sm text-grafite/80">{c.texto}</p>
        <BotaoWhats mensagem={MENSAGENS.categoria(c.titulo)} className="mt-4 min-h-10! w-full rounded-full! text-sm!"
                    rotulo={`Solicitar orçamento de ${c.titulo.toLowerCase()} no WhatsApp`}>Solicitar Orçamento</BotaoWhats>
        <button type="button" onClick={aoVer} aria-pressed={ativo}
                className="mt-2 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-vermelho hover:underline underline-offset-4">
          {ativo ? "Modelos abaixo" : "Ver modelos"}<ChevronDown className="size-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

function CartaoProduto({ p }: { p: Produto }) {
  const nome = nomeProduto(p);
  return (
    <li className="group flex flex-col rounded-2xl bg-white p-4 shadow-[0_8px_24px_-18px_rgb(23_21_21/.4)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgb(23_21_21/.5)]">
      <div className="relative grid aspect-[5/4] place-items-center overflow-hidden rounded-xl bg-gelo p-4">
        <img src={`/${p.foto}`} alt={`Bateria ${nome}`} loading="lazy" decoding="async" width={480} height={384}
             className="max-h-full w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105" />
        {p.tecnologia !== "Comum" && <span className="absolute top-2.5 left-2.5 rounded-full bg-preto px-2.5 py-0.5 text-xs font-bold text-white">{p.tecnologia}</span>}
      </div>
      <p className="mt-4 text-xs font-semibold tracking-wide text-vermelho uppercase">{p.marca}</p>
      <h3 className="font-titulo text-2xl font-extrabold">{p.modelo}</h3>
      <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-black/8 pt-3 text-sm">
        <div><dt className="text-xs text-prata">Amperagem</dt><dd className="font-semibold tabular-nums">{p.ah} Ah</dd></div>
        <div><dt className="text-xs text-prata">Partida</dt><dd className="font-semibold tabular-nums">{p.cca ? `${p.cca} CCA` : "—"}</dd></div>
        <div><dt className="text-xs text-prata">Garantia</dt><dd className="font-semibold tabular-nums">{p.garantia} meses</dd></div>
      </dl>
      <p className="mt-2 text-xs text-prata">Medidas {p.medidas} cm</p>
      <BotaoWhats mensagem={MENSAGENS.produto(nome)} className="mt-4 min-h-11! rounded-full! text-sm!" rotulo={`Consultar preço da bateria ${nome} no WhatsApp`}>
        Consultar preço
      </BotaoWhats>
    </li>
  );
}

export function Produtos() {
  const [cat, setCat] = useState<CategoriaId>("carro");
  const [busca, setBusca] = useState("");
  const [qtd, setQtd] = useState(POR_PAGINA);

  const lista = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const num = /^\d+$/.test(termo) ? Number(termo) : null;
    return doCategoria(cat)
      .filter((p) => !termo || (num !== null ? p.ah === num : `${p.marca} ${p.modelo}`.toLowerCase().includes(termo)))
      .sort((a, b) => a.ah - b.ah);
  }, [cat, busca]);

  const escolher = (id: CategoriaId, rolar = false) => {
    setCat(id); setQtd(POR_PAGINA); setBusca("");
    if (rolar) requestAnimationFrame(() => document.getElementById("modelos")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <section id="produtos" aria-labelledby="produtos-titulo" className="relative bg-gelo px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <TituloSecao id="produtos-titulo" linha1="Encontre a bateria certa" linha2="para seu veículo."
          texto="Oferecemos soluções para diversos tipos de veículos. Preço e disponibilidade você confirma direto no WhatsApp." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIAS.map((c, i) => (
            <Revelar key={c.id} atraso={i * 90}>
              <CartaoCategoria id={c.id} ativo={c.id === cat} aoVer={() => escolher(c.id, true)} />
            </Revelar>
          ))}
        </div>

        <div id="modelos" className="mt-20 scroll-mt-24">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="titulo text-2xl md:text-3xl">Baterias para <span className="text-vermelho">{CATEGORIAS.find((c) => c.id === cat)!.titulo.replace("Baterias para ", "")}</span></h3>
              <p className="mt-1 text-grafite/70" aria-live="polite">{lista.length} {lista.length === 1 ? "modelo" : "modelos"}{busca && " encontrados"}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div role="tablist" aria-label="Tipo de veículo" className="flex gap-1 overflow-x-auto rounded-full bg-white p-1 shadow-sm">
                {CATEGORIAS.map((c) => (
                  <button key={c.id} role="tab" aria-selected={c.id === cat} onClick={() => escolher(c.id)}
                          className="min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold text-grafite transition-colors hover:bg-gelo aria-selected:bg-vermelho aria-selected:text-white">
                    {c.curto}
                  </button>
                ))}
              </div>
              <label className="relative">
                <span className="sr-only">Buscar por modelo, marca ou amperagem</span>
                <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-prata" aria-hidden="true" />
                <input type="search" value={busca} onChange={(e) => { setBusca(e.target.value); setQtd(POR_PAGINA); }}
                       placeholder="Modelo ou Ah (ex.: 60)"
                       className="min-h-12 w-full rounded-full border border-black/10 bg-white pr-4 pl-10 shadow-sm outline-none focus:border-vermelho sm:w-60" />
              </label>
            </div>
          </div>

          {lista.length === 0 ? (
            <div className="mt-8 rounded-2xl bg-white p-8">
              <p className="text-lg"><strong>Nenhum modelo encontrado com essa busca.</strong> Envie o modelo do seu veículo no WhatsApp que a equipe indica a bateria certa.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button type="button" onClick={() => setBusca("")} className="min-h-12 rounded-lg border-2 border-preto px-5 font-semibold hover:bg-preto hover:text-white">Limpar busca</button>
                <BotaoWhats mensagem={MENSAGENS.produtos}>Consultar no WhatsApp</BotaoWhats>
              </div>
            </div>
          ) : (
            <>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {lista.slice(0, qtd).map((p) => <CartaoProduto key={p.id} p={p} />)}
              </ul>
              {qtd < lista.length && (
                <div className="mt-10 text-center">
                  <button type="button" onClick={() => setQtd((q) => q + POR_PAGINA)}
                          className="min-h-12 rounded-full border-2 border-preto px-8 font-semibold transition-colors hover:bg-preto hover:text-white">
                    Ver mais modelos ({lista.length - qtd})
                  </button>
                </div>
              )}
            </>
          )}
          <p className="mt-10 text-sm text-grafite/70">
            Dados técnicos da tabela de produtos da Batel. Fotos ilustrativas. Também temos baterias estacionárias e para nobreak: consulte no WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
