import { useMemo, useState, type FormEvent } from "react";
import { BatteryFull, Check, ChevronDown } from "lucide-react";
import { MENSAGENS } from "../config/empresa";
import { linhasDe, nomeProduto, reais, TIPOS, type CategoriaId, type Linha } from "../data/produtos";
import { useSite } from "../data/site";
import { linkWhatsApp } from "../lib/whatsapp";
import { BotaoWhats } from "./Botao";
import { Foto } from "./Foto";
import { IconeWhatsApp } from "./Icones";
import { TituloSecao } from "./Revelar";

const VEICULO: Record<CategoriaId, { nome: string; na: string; foto: string; campo: "fotoCarro" | "fotoMoto" | "fotoVan" | "fotoCaminhao"; exemplo: string }> = {
  carro: { nome: "Carro", na: "carro", campo: "fotoCarro", foto: "/img/fotos/card-carro.webp", exemplo: "Ex.: Onix 1.0" },
  moto: { nome: "Moto", na: "moto", campo: "fotoMoto", foto: "/img/fotos/card-moto.webp", exemplo: "Ex.: CG 160" },
  utilitario: { nome: "Van ou utilitário", na: "van ou utilitário", campo: "fotoVan", foto: "/img/fotos/card-van.webp", exemplo: "Ex.: Sprinter 415" },
  pesado: { nome: "Caminhão ou ônibus", na: "caminhão ou ônibus", campo: "fotoCaminhao", foto: "/img/fotos/card-caminhao.webp", exemplo: "Ex.: Volvo FH 460" },
};

/**
 * Filtro inicial vindo da URL (?categoria=carro&busca=moura), usado pelos redirecionamentos
 * das páginas antigas (vercel.json). Marca fora do catálogo atual mostra todas.
 */
const daUrl = () => {
  const q = new URLSearchParams(window.location.search);
  const c = q.get("categoria");
  const b = (q.get("busca") ?? "").toLowerCase();
  return {
    tipo: TIPOS.find((x) => x === c) ?? ("carro" as CategoriaId),
    busca: b,
  };
};

const faixaAh = (l: Linha) => {
  const ahs = l.modelos.flatMap((p) => p.ah ?? []);
  if (!ahs.length) return "";
  const min = ahs[0], max = ahs[ahs.length - 1];
  return min === max ? `${min} Ah` : `${min} a ${max} Ah`;
};
const USO: Record<Linha["tecnologia"], string> = {
  Comum: "Linha convencional",
  EFB: "EFB, para start-stop",
  AGM: "AGM, para start-stop",
};

function CartaoLinha({ l, tipo, selo }: { l: Linha; tipo: CategoriaId; selo: string }) {
  const precos = l.modelos.flatMap((p) => p.preco ?? []);
  const menor = Math.min(...precos);
  return (
    <li className="flex flex-col rounded-lg border border-black/8 bg-white p-3.5">
      <div className="grid grid-cols-[104px_1fr] items-center gap-x-4 sm:block">
        <div className="grid aspect-square place-items-center overflow-hidden rounded-md bg-gelo sm:aspect-[4/3]">
          <Foto src={l.foto} alt={`Bateria da linha ${l.nome}`} loading="lazy" decoding="async" width={480} height={360} className="size-full object-contain"
                senao={<BatteryFull className="size-7 text-prata" strokeWidth={1.4} aria-hidden="true" />} />
        </div>
        <div className="sm:mt-3">
          <h4 className="font-titulo text-lg leading-tight font-bold">{l.nome}</h4>
          <p className="mt-1 text-[13px] text-grafite/75">{l.descricao || USO[l.tecnologia]}</p>
          <p className="text-[13px] text-grafite/75">{faixaAh(l)}</p>
          {precos.length > 0 && (
            <p className="mt-1.5 text-[13px] text-grafite">{Math.max(...precos) > menor || precos.length < l.modelos.length ? "A partir de " : ""}
              <strong className="font-titulo text-base font-bold text-preto tabular-nums">{reais(menor)}</strong></p>
          )}
          {selo && <p className="mt-1 text-[13px] font-medium text-grafite">{selo}</p>}
        </div>
      </div>
      <BotaoWhats mensagem={MENSAGENS.linha(l.nome, VEICULO[tipo].na)} variante="contorno-escuro"
                  className="mt-3.5 min-h-11! px-3! text-[13px]! hover:border-vermelho! hover:bg-vermelho! hover:text-white!"
                  rotulo={`Consultar bateria ${l.nome} no WhatsApp`}>Consultar no WhatsApp</BotaoWhats>
      <details className="group mt-1.5">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center gap-1 text-[13px] font-medium text-grafite hover:text-vermelho [&::-webkit-details-marker]:hidden">
          {l.modelos.length === 1 ? "Ver modelo" : `Ver ${l.modelos.length} modelos`}
          <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <ul className="divide-y divide-black/8 border-t border-black/8">
          {l.modelos.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-2 py-2">
              <Foto src={p.foto} alt={`Bateria ${nomeProduto(p)}`} loading="lazy" decoding="async" width={480} height={360}
                    className="aspect-[4/3] w-16 shrink-0 rounded bg-gelo object-contain" />
              <div className="min-w-0 flex-1 text-xs leading-relaxed text-grafite/75">
                <p className="text-[13px] font-semibold text-preto">{p.modelo}</p>
                {p.preco && <p className="text-[13px] font-semibold text-vermelho tabular-nums">{reais(p.preco)}</p>}
                <p className="tabular-nums">{[p.ah && `${p.ah} Ah`, p.cca && `${p.cca} CCA`, p.garantia && `garantia ${p.garantia} meses`].filter(Boolean).join(", ")}</p>
                {p.medidas && <p className="tabular-nums">{p.medidas} cm</p>}
                {p.descricao && <p>{p.descricao}</p>}
              </div>
              <a href={linkWhatsApp(MENSAGENS.produto(nomeProduto(p)))} target="_blank" rel="noopener"
                 aria-label={`Consultar preço da bateria ${nomeProduto(p)} no WhatsApp`}
                 className="grid size-11 shrink-0 place-items-center rounded-md text-vermelho transition-colors hover:bg-vermelho hover:text-white">
                <IconeWhatsApp className="size-4.5" />
              </a>
            </li>
          ))}
        </ul>
      </details>
    </li>
  );
}

export function Produtos() {
  const [tipo, setTipo] = useState<CategoriaId>(() => daUrl().tipo);
  const [escolhida, setMarca] = useState<string | null>(null); // null = ainda vale a marca da URL
  const [busca] = useState(() => daUrl().busca);
  const [modelo, setModelo] = useState("");
  const [ano, setAno] = useState("");

  const site = useSite();
  const t = site.textos;
  const linhas = useMemo(() => linhasDe(tipo, site), [tipo, site]);
  const marcas = [...new Set(linhas.map((l) => l.marca))];
  // marca que não existe para o tipo escolhido (ou saiu da planilha) vale como "sem preferência"
  const marca = marcas.find((m) => (escolhida === null ? busca.startsWith(m.toLowerCase()) : m === escolhida)) ?? "";
  const visiveis = marca ? linhas.filter((l) => l.marca === marca) : linhas;

  const escolherTipo = (id: CategoriaId) => {
    setTipo(id);
    setMarca(marca && linhasDe(id, site).some((l) => l.marca === marca) ? marca : "");
  };
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    const msg = MENSAGENS.veiculo({ tipo: VEICULO[tipo].nome, modelo: modelo.trim(), ano: ano.trim(), marca });
    window.open(linkWhatsApp(msg), "_blank", "noopener");
  };

  const campo = "mt-1.5 min-h-11 w-full rounded-md border border-black/20 bg-white px-3 text-base outline-none placeholder:text-grafite/55 focus:border-preto";

  return (
    <section id="produtos" aria-labelledby="produtos-titulo" className="relative bg-gelo px-5 py-14 md:px-8 md:py-18">
      <div className="mx-auto max-w-6xl">
        <TituloSecao id="produtos-titulo" titulo={t.buscaTitulo}
          texto={t.buscaTexto} />

        <form onSubmit={enviar} className="mt-8 rounded-lg border border-black/8 bg-white p-4 md:p-6">
          <fieldset>
            <legend className="text-sm font-semibold">Tipo de veículo</legend>
            <div className="mt-2.5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {TIPOS.map((id) => (
                <label key={id} className="group relative cursor-pointer overflow-hidden rounded-md border-2 border-transparent bg-gelo transition-colors has-checked:border-vermelho has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-vermelho">
                  <input type="radio" name="tipo" value={id} checked={tipo === id} onChange={() => escolherTipo(id)} className="sr-only" />
                  <Foto src={t[VEICULO[id].campo]} reserva={VEICULO[id].foto} alt="" loading="lazy" decoding="async" width={800} height={600} className="aspect-[16/9] w-full object-cover" />
                  <span className="flex min-h-11 items-center justify-between gap-2 px-3 py-2 text-sm leading-tight font-semibold">
                    {VEICULO[id].nome}
                    <Check className={`size-4 shrink-0 text-vermelho ${tipo === id ? "" : "invisible"}`} strokeWidth={3} aria-hidden="true" />
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-5 grid grid-cols-[1fr_6.5rem] items-end gap-3 md:grid-cols-[1fr_7rem_12rem_auto]">
            <label className="text-sm font-semibold">Modelo do veículo
              <input required value={modelo} onChange={(e) => setModelo(e.target.value)} maxLength={60} autoComplete="off"
                     placeholder={VEICULO[tipo].exemplo} className={`${campo} font-normal`} />
            </label>
            <label className="text-sm font-semibold">Ano
              <input value={ano} onChange={(e) => setAno(e.target.value.replace(/\D/g, ""))} maxLength={4} inputMode="numeric" autoComplete="off"
                     placeholder="2018" className={`${campo} font-normal`} />
            </label>
            <label className="text-sm font-semibold max-md:col-span-2">Marca da bateria
              <select value={marca} onChange={(e) => setMarca(e.target.value)} className={`${campo} font-normal`}>
                <option value="">Sem preferência</option>
                {marcas.map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
            <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-vermelho px-5 text-sm font-semibold text-white transition-colors hover:bg-vermelho-2 max-md:col-span-2">
              <IconeWhatsApp className="size-4 shrink-0" />Enviar no WhatsApp
            </button>
          </div>
          {t.trocaAviso && <p className="mt-4 text-[13px] text-grafite/75">{t.trocaAviso}</p>}
        </form>

        <div id="modelos" className="mt-12 scroll-mt-4">
          <h3 className="titulo text-xl md:text-2xl" aria-live="polite">
            {marca ? `Baterias ${marca}` : "Baterias"} para {VEICULO[tipo].na}
          </h3>
          <ul className="mt-5 grid items-start gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
            {visiveis.map((l) => <CartaoLinha key={`${tipo}-${l.nome}`} l={l} tipo={tipo} selo={t.trocaSelo} />)}
          </ul>
          {!linhas.length && <p className="text-[15px] text-grafite/75">Consulte os modelos disponíveis pelo WhatsApp.</p>}
          <p className="mt-6 text-[13px] text-grafite/75">
            {t.catalogoFim}{" "}
            <a href={linkWhatsApp(MENSAGENS.estacionaria)} target="_blank" rel="noopener" className="font-semibold text-preto underline underline-offset-4 hover:text-vermelho">Consultar no WhatsApp</a>
          </p>
        </div>
      </div>
    </section>
  );
}
