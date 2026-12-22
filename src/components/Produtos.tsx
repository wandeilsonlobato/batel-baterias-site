import { useMemo, useState, type FormEvent } from "react";
import { BatteryFull, Check, ChevronDown } from "lucide-react";
import { MENSAGENS } from "../config/empresa";
import { CATEGORIAS, linhasDe, MARCAS, nomeProduto, temFotoPropria, type CategoriaId, type Linha, type Marca } from "../data/produtos";
import { linkWhatsApp } from "../lib/whatsapp";
import { BotaoWhats } from "./Botao";
import { IconeWhatsApp } from "./Icones";
import { TituloSecao } from "./Revelar";

const VEICULO: Record<CategoriaId, { nome: string; na: string; foto: string; exemplo: string }> = {
  carro: { nome: "Carro", na: "carro", foto: "/img/fotos/card-carro.webp", exemplo: "Ex.: Onix 1.0" },
  moto: { nome: "Moto", na: "moto", foto: "/img/fotos/card-moto.webp", exemplo: "Ex.: CG 160" },
  utilitario: { nome: "Van ou utilitário", na: "van ou utilitário", foto: "/img/fotos/card-van.webp", exemplo: "Ex.: Sprinter 415" },
  pesado: { nome: "Caminhão ou ônibus", na: "caminhão ou ônibus", foto: "/img/fotos/card-caminhao.webp", exemplo: "Ex.: Volvo FH 460" },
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
    tipo: CATEGORIAS.find((x) => x.id === c)?.id ?? ("carro" as CategoriaId),
    marca: MARCAS.find((m) => b.startsWith(m.toLowerCase())) ?? ("" as const),
  };
};

const faixaAh = (l: Linha) => {
  const min = l.modelos[0].ah, max = l.modelos[l.modelos.length - 1].ah;
  return min === max ? `${min} Ah` : `${min} a ${max} Ah`;
};
const USO: Record<Linha["tecnologia"], string> = {
  Comum: "Linha convencional",
  EFB: "EFB, para start-stop",
  AGM: "AGM, para start-stop",
};

function CartaoLinha({ l, tipo }: { l: Linha; tipo: CategoriaId }) {
  return (
    <li className="flex flex-col rounded-lg border border-black/8 bg-white p-3.5">
      <div className="grid grid-cols-[104px_1fr] items-center gap-x-4 sm:block">
        <div className="grid aspect-square place-items-center overflow-hidden rounded-md bg-gelo sm:aspect-[4/3]">
          {l.foto
            ? <img src={`/${l.foto}`} alt={`Bateria da linha ${l.nome}`} loading="lazy" decoding="async" width={480} height={360} className="size-full object-contain" />
            : <BatteryFull className="size-7 text-prata" strokeWidth={1.4} aria-hidden="true" />}
        </div>
        <div className="sm:mt-3">
          <h4 className="font-titulo text-lg leading-tight font-bold">{l.nome}</h4>
          <p className="mt-1 text-[13px] text-grafite/75">{USO[l.tecnologia]}</p>
          <p className="text-[13px] text-grafite/75">{faixaAh(l)}</p>
          <p className="mt-1 text-[13px] font-medium text-grafite">Preço à base de troca</p>
        </div>
      </div>
      <BotaoWhats mensagem={MENSAGENS.linha(l.nome, VEICULO[tipo].na)} variante="contorno-escuro"
                  className="mt-3.5 min-h-11! px-3! text-[13px]! hover:border-vermelho! hover:bg-vermelho! hover:text-white!"
                  rotulo={`Consultar bateria ${l.nome} no WhatsApp`}>Consultar no WhatsApp</BotaoWhats>
      <details className="group mt-1.5">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center gap-1 text-[13px] font-medium text-grafite hover:text-vermelho [&::-webkit-details-marker]:hidden">
          Ver {l.modelos.length} modelos
          <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <ul className="divide-y divide-black/8 border-t border-black/8">
          {l.modelos.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-2 py-2">
              {temFotoPropria(p) && (
                <img src={`/${p.foto}`} alt={`Bateria ${nomeProduto(p)}`} loading="lazy" decoding="async" width={480} height={360}
                     className="w-16 shrink-0 rounded bg-gelo" />
              )}
              <div className="min-w-0 flex-1 text-xs leading-relaxed text-grafite/75">
                <p className="text-[13px] font-semibold text-preto">{p.modelo}</p>
                <p className="tabular-nums">{p.ah} Ah{p.cca ? `, ${p.cca} CCA` : ""}{p.garantia ? `, garantia ${p.garantia} meses` : ""}</p>
                {p.medidas && <p className="tabular-nums">{p.medidas} cm</p>}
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
  const [marca, setMarca] = useState<Marca | "">(() => daUrl().marca);
  const [modelo, setModelo] = useState("");
  const [ano, setAno] = useState("");

  const linhas = useMemo(() => linhasDe(tipo), [tipo]);
  const marcas = MARCAS.filter((m) => linhas.some((l) => l.marca === m));
  const visiveis = marca ? linhas.filter((l) => l.marca === marca) : linhas;

  const escolherTipo = (id: CategoriaId) => {
    setTipo(id);
    // a marca escolhida pode não existir para o novo tipo (ex.: não há Zetta para moto)
    if (marca && !linhasDe(id).some((l) => l.marca === marca)) setMarca("");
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
        <TituloSecao id="produtos-titulo" titulo="Qual é o seu veículo?"
          texto="Escolha o tipo, escreva o modelo e envie. A equipe da Batel responde no WhatsApp com a bateria certa e o preço." />

        <form onSubmit={enviar} className="mt-8 rounded-lg border border-black/8 bg-white p-4 md:p-6">
          <fieldset>
            <legend className="text-sm font-semibold">Tipo de veículo</legend>
            <div className="mt-2.5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {CATEGORIAS.map(({ id }) => (
                <label key={id} className="group relative cursor-pointer overflow-hidden rounded-md border-2 border-transparent bg-gelo transition-colors has-checked:border-vermelho has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-vermelho">
                  <input type="radio" name="tipo" value={id} checked={tipo === id} onChange={() => escolherTipo(id)} className="sr-only" />
                  <img src={VEICULO[id].foto} alt="" loading="lazy" decoding="async" width={800} height={600} className="aspect-[16/9] w-full object-cover" />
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
              <select value={marca} onChange={(e) => setMarca(e.target.value as Marca | "")} className={`${campo} font-normal`}>
                <option value="">Sem preferência</option>
                {marcas.map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
            <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-vermelho px-5 text-sm font-semibold text-white transition-colors hover:bg-vermelho-2 max-md:col-span-2">
              <IconeWhatsApp className="size-4 shrink-0" />Enviar no WhatsApp
            </button>
          </div>
          <p className="mt-4 text-[13px] text-grafite/75">
            Os preços informados no atendimento são à base de troca: valem com a entrega da sua bateria usada.
          </p>
        </form>

        <div id="modelos" className="mt-12 scroll-mt-4">
          <h3 className="titulo text-xl md:text-2xl" aria-live="polite">
            {marca ? `Baterias ${marca}` : "Baterias"} para {VEICULO[tipo].na}
          </h3>
          <ul className="mt-5 grid items-start gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
            {visiveis.map((l) => <CartaoLinha key={`${tipo}-${l.nome}`} l={l} tipo={tipo} />)}
          </ul>
          <p className="mt-6 text-[13px] text-grafite/75">
            Imagens ilustrativas de cada linha. Também trabalhamos com baterias estacionárias e para nobreak.{" "}
            <a href={linkWhatsApp(MENSAGENS.estacionaria)} target="_blank" rel="noopener" className="font-semibold text-preto underline underline-offset-4 hover:text-vermelho">Consultar no WhatsApp</a>
          </p>
        </div>
      </div>
    </section>
  );
}
