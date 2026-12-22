import { useMemo, useState } from "react";
import { BatteryFull, ChevronDown, Search } from "lucide-react";
import { MENSAGENS } from "../config/empresa";
import { CATEGORIAS, doCategoria, fotoDoModelo, nomeProduto, type CategoriaId, type Produto } from "../data/produtos";
import { BotaoWhats } from "./Botao";
import { Revelar, TituloSecao } from "./Revelar";

const POR_PAGINA = 8;
const IDS: CategoriaId[] = ["carro", "moto", "utilitario", "pesado"];
/** Sem acento e em minúsculas, para a busca achar "america" em "América". */
const normal = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
/** Filtro inicial vindo da URL (?categoria=carro&busca=moura), usado pelos redirecionamentos das páginas antigas. */
const daUrl = () => {
  const q = new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);
  const c = q.get("categoria") as CategoriaId | null;
  return { cat: c && IDS.includes(c) ? c : ("carro" as CategoriaId), busca: q.get("busca") ?? "" };
};
const FOTO: Record<CategoriaId, string> = {
  carro: "/img/fotos/card-carro.webp", moto: "/img/fotos/card-moto.webp",
  utilitario: "/img/fotos/card-van.webp", pesado: "/img/fotos/card-caminhao.webp",
};
const NOME: Record<CategoriaId, string> = { carro: "Automotivas", moto: "Motocicletas", utilitario: "Utilitários", pesado: "Veículos Pesados" };

function CartaoCategoria({ id, ativo, aoVer }: { id: CategoriaId; ativo: boolean; aoVer: () => void }) {
  const c = CATEGORIAS.find((x) => x.id === id)!;
  const total = doCategoria(id).length;
  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-lg border bg-white transition-colors ${ativo ? "border-vermelho" : "border-black/8 hover:border-black/20"}`}>
      <button type="button" onClick={aoVer} aria-pressed={ativo} className="block text-left" aria-label={`Ver modelos para ${NOME[id].toLowerCase()}`}>
        <div className="aspect-[16/10] overflow-hidden bg-grafite">
          <img src={FOTO[id]} alt="" loading="lazy" decoding="async" width={800} height={600}
               className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
      </button>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
          <h3 className="font-titulo text-[15px] font-semibold sm:text-[17px]">{NOME[id]}</h3>
          <span className="text-xs text-prata">{total} modelos</span>
        </div>
        <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-grafite/75 max-sm:hidden">{c.texto}</p>
        <div className="mt-auto flex flex-col-reverse items-stretch gap-1 pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:pt-4">
          <button type="button" onClick={aoVer} aria-pressed={ativo}
                  className="inline-flex min-h-9 items-center justify-center gap-1 whitespace-nowrap text-[13px] font-semibold text-preto hover:text-vermelho">
            {ativo ? "Exibindo" : "Ver modelos"}<ChevronDown className="size-3.5" aria-hidden="true" />
          </button>
          <BotaoWhats mensagem={MENSAGENS.categoria(c.titulo)} className="min-h-9! px-3! text-[13px]!"
                      rotulo={`Solicitar orçamento de ${c.titulo.toLowerCase()} no WhatsApp`}>Orçamento</BotaoWhats>
        </div>
      </div>
    </article>
  );
}

function CartaoProduto({ p }: { p: Produto }) {
  const nome = nomeProduto(p);
  const exata = fotoDoModelo(p);
  return (
    <li className="grid grid-cols-[96px_1fr] gap-x-3 rounded-lg border border-black/8 bg-white p-3 transition-colors hover:border-black/20 sm:flex sm:flex-col sm:p-3.5">
      <div className="relative grid aspect-square w-full place-items-center self-start overflow-hidden rounded-md bg-gelo sm:aspect-[4/3] sm:self-stretch">
        {p.foto ? (
          <img src={`/${p.foto}`} alt={exata ? `Bateria ${nome}` : `Foto ilustrativa de bateria da linha ${p.marca}`}
               loading="lazy" decoding="async" width={480} height={360} className="size-full object-contain" />
        ) : (
          <div className="grid justify-items-center gap-1 px-2 text-center text-prata">
            <BatteryFull className="size-7" strokeWidth={1.4} aria-hidden="true" />
            <span className="font-titulo text-[13px] font-semibold text-grafite/70">{p.marca}</span>
            <span className="text-[10px]">Foto indisponível</span>
          </div>
        )}
        {p.foto && !exata && <span className="absolute right-1.5 bottom-1 text-[10px] text-prata" aria-hidden="true">Foto da linha</span>}
        {p.tecnologia !== "Comum" && <span className="absolute top-1.5 left-1.5 rounded bg-preto px-1.5 py-0.5 text-[11px] font-semibold text-white">{p.tecnologia}</span>}
      </div>
      <div className="flex min-w-0 flex-col">
      <p className="text-xs font-medium text-prata sm:mt-3">{p.marca}</p>
      <h3 className="font-titulo text-lg font-bold leading-tight">{p.modelo}</h3>
      <dl className="mt-2 grid grid-cols-3 gap-2 border-t border-black/6 pt-2 text-[13px] sm:mt-3 sm:pt-3">
        <div><dt className="text-[11px] text-prata">Amperagem</dt><dd className="font-semibold tabular-nums">{p.ah} Ah</dd></div>
        <div><dt className="text-[11px] text-prata">Partida</dt><dd className="font-semibold tabular-nums">{p.cca ? `${p.cca} CCA` : "—"}</dd></div>
        <div><dt className="text-[11px] text-prata">Garantia</dt><dd className="font-semibold tabular-nums">{p.garantia} meses</dd></div>
      </dl>
      <p className="mt-2 text-[11px] text-prata">Medidas {p.medidas} cm</p>
      <BotaoWhats mensagem={MENSAGENS.produto(nome)} variante="contorno-escuro" className="mt-3 min-h-9! text-[13px]! hover:border-vermelho! hover:bg-vermelho! hover:text-white!"
                  rotulo={`Consultar preço da bateria ${nome} no WhatsApp`}>
        Consultar preço
      </BotaoWhats>
      </div>
    </li>
  );
}

export function Produtos() {
  const [cat, setCat] = useState<CategoriaId>(() => daUrl().cat);
  const [busca, setBusca] = useState(() => daUrl().busca);
  const [qtd, setQtd] = useState(POR_PAGINA);

  const lista = useMemo(() => {
    const termo = normal(busca.trim());
    const num = /^\d+$/.test(termo) ? Number(termo) : null;
    return doCategoria(cat)
      .filter((p) => !termo || (num !== null ? p.ah === num : normal(`${p.marca} ${p.modelo}`).includes(termo)))
      .sort((a, b) => a.ah - b.ah);
  }, [cat, busca]);

  const escolher = (id: CategoriaId, rolar = false) => {
    setCat(id); setQtd(POR_PAGINA); setBusca("");
    if (rolar) requestAnimationFrame(() => document.getElementById("modelos")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <section id="produtos" aria-labelledby="produtos-titulo" className="relative bg-gelo px-5 py-14 md:px-8 md:py-18">
      <div className="mx-auto max-w-6xl">
        <TituloSecao id="produtos-titulo" titulo="Encontre a bateria certa para seu veículo"
          texto="Oferecemos soluções para diversos tipos de veículos. Preço e disponibilidade você confirma direto no WhatsApp." />
        <div className="mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {CATEGORIAS.map((c) => (
            <Revelar key={c.id}>
              <CartaoCategoria id={c.id} ativo={c.id === cat} aoVer={() => escolher(c.id, true)} />
            </Revelar>
          ))}
        </div>

        <div id="modelos" className="mt-12 scroll-mt-4">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="titulo text-xl md:text-2xl">Baterias para <span>{CATEGORIAS.find((c) => c.id === cat)!.titulo.replace("Baterias para ", "")}</span></h3>
              <p className="mt-1 text-[13px] text-grafite/70" aria-live="polite">{lista.length} {lista.length === 1 ? "modelo" : "modelos"}{busca && " encontrados"}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div role="tablist" aria-label="Tipo de veículo" className="flex gap-0.5 overflow-x-auto rounded-md border border-black/8 bg-white p-0.5">
                {CATEGORIAS.map((c) => (
                  <button key={c.id} role="tab" aria-selected={c.id === cat} onClick={() => escolher(c.id)}
                          className="min-h-9 shrink-0 rounded px-3.5 text-[13px] font-medium text-grafite transition-colors hover:bg-gelo aria-selected:bg-preto aria-selected:text-white">
                    {c.curto}
                  </button>
                ))}
              </div>
              <label className="relative">
                <span className="sr-only">Buscar por modelo, marca ou amperagem</span>
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-prata" aria-hidden="true" />
                <input type="search" value={busca} onChange={(e) => { setBusca(e.target.value); setQtd(POR_PAGINA); }}
                       placeholder="Modelo ou Ah (ex.: 60)"
                       className="min-h-10 w-full rounded-md border border-black/10 bg-white pr-3 pl-9 text-sm outline-none focus:border-preto sm:w-56" />
              </label>
            </div>
          </div>

          {lista.length === 0 ? (
            <div className="mt-6 rounded-lg border border-black/8 bg-white p-6">
              <p className="text-[15px]"><strong>Nenhum modelo encontrado com essa busca.</strong> Envie o modelo do seu veículo no WhatsApp que a equipe indica a bateria certa.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button type="button" onClick={() => setBusca("")} className="min-h-11 rounded-md border border-preto/20 px-5 text-sm font-semibold hover:border-preto">Limpar busca</button>
                <BotaoWhats mensagem={MENSAGENS.produtos}>Consultar no WhatsApp</BotaoWhats>
              </div>
            </div>
          ) : (
            <>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
                {lista.slice(0, qtd).map((p) => <CartaoProduto key={p.id} p={p} />)}
              </ul>
              {qtd < lista.length && (
                <div className="mt-8 text-center">
                  <button type="button" onClick={() => setQtd((q) => q + POR_PAGINA)}
                          className="min-h-10 rounded-md border border-preto/20 bg-white px-6 text-sm font-semibold transition-colors hover:border-preto">
                    Ver mais modelos ({lista.length - qtd})
                  </button>
                </div>
              )}
            </>
          )}
          <p className="mt-8 text-xs text-grafite/60">
            Dados técnicos da tabela de produtos da Batel. Onde aparece “Foto da linha”, a imagem representa a linha do produto, não o modelo exato. Também temos baterias estacionárias e para nobreak: consulte no WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
