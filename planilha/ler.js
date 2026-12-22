/** Transforma o arquivo .xlsx da planilha nos dados do site. Célula com erro nunca derruba o site: é ignorada. */
import lerExcel from "read-excel-file/node";
import CAMPOS from "./campos.js";

export const norm = (v) => String(v ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
const texto = (v) => {
  if (v == null || v instanceof Date) return "";
  const t = String(v).trim();
  return /^#(REF!|N\/A|NAME\?|VALUE!|DIV\/0!|ERROR!|NULL!|NUM!)/.test(t) ? "" : t;
};
/** Aceita 410, "410,00", "R$ 1.234,56" e "18 meses". */
export const numero = (v) => {
  if (typeof v === "number") return Number.isFinite(v) && v > 0 ? v : null;
  let t = texto(v).replace(/[^\d.,]/g, "");
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  const n = parseFloat(t);
  return Number.isFinite(n) && n > 0 ? n : null;
};
const naoMostrar = (v) => ["nao", "n", "false", "0"].includes(norm(v));

/** Link do Google Drive, link https de imagem ou o nome de uma foto que já está no site. */
export const foto = (v) => {
  const t = texto(v);
  if (!t) return null;
  if (/^https?:\/\//i.test(t)) {
    let u;
    try { u = new URL(t); } catch { return null; }
    if (/(^|\.)(drive|docs)\.google\.com$/.test(u.hostname)) {
      if (u.pathname.includes("/folders/")) return null;
      const id = u.pathname.match(/\/d\/([\w-]{20,})/)?.[1] ?? u.searchParams.get("id");
      return id && /^[\w-]{20,}$/.test(id) ? `/api/foto?id=${id}` : null;
    }
    return u.protocol === "https:" ? u.href : null;
  }
  const nome = norm(t).replace(/\.webp$/, "");
  return /^[a-z0-9-]+$/.test(nome) ? `/img/produtos/${nome}.webp` : null;
};

const TIPOS = { carro: "carro", moto: "moto", van: "utilitario", utilitario: "utilitario", "van ou utilitario": "utilitario",
  caminhao: "pesado", onibus: "pesado", "caminhao ou onibus": "pesado" };
const TECS = { agm: "AGM", efb: "EFB" };

/** Lê uma aba como lista de objetos. O cabeçalho é a primeira linha que tem todas as colunas pedidas. */
const tabela = (abas, nome, colunas) => {
  const linhas = abas.find((a) => norm(a.sheet) === norm(nome))?.data;
  if (!linhas) return null;
  const obrigatorias = Object.values(colunas).slice(0, 2);
  const cab = linhas.findIndex((l) => obrigatorias.every((c) => l.some((x) => norm(x).startsWith(c))));
  if (cab < 0) return null;
  const pos = Object.entries(colunas).map(([k, c]) => [k, linhas[cab].findIndex((x) => norm(x).startsWith(c))]);
  return linhas.slice(cab + 1).map((l) => Object.fromEntries(pos.map(([k, i]) => [k, i < 0 ? null : l[i]])));
};

const telefone = (t) => {
  let d = t.replace(/\D/g, "").replace(/^0+/, "");
  if (d.length === 10 || d.length === 11) d = `55${d}`;
  return d.length === 12 || d.length === 13 ? d : "";
};

export async function lerPlanilha(arquivo) {
  const abas = await lerExcel(arquivo);
  const saida = {};

  const marcas = tabela(abas, "Marcas", { nome: "marca", mostrar: "mostrar" })?.filter((m) => texto(m.nome));
  const escondidas = new Set((marcas ?? []).filter((m) => naoMostrar(m.mostrar)).map((m) => norm(m.nome)));
  const nomes = new Map((marcas ?? []).map((m) => [norm(m.nome), texto(m.nome)]));

  const produtos = (tabela(abas, "Produtos", { modelo: "modelo", tipo: "veiculo", mostrar: "mostrar", marca: "marca", linha: "linha",
    ah: "ah", cca: "cca", garantia: "garantia", medidas: "medidas", preco: "preco", descricao: "descricao", foto: "foto" }) ?? [])
    .flatMap((p, i) => {
      const tipo = TIPOS[norm(p.tipo)], modelo = texto(p.modelo), marca = nomes.get(norm(p.marca)) ?? texto(p.marca);
      if (!tipo || !modelo || !marca || naoMostrar(p.mostrar) || escondidas.has(norm(marca))) return [];
      const tecnologia = TECS[norm(p.linha)] ?? "Comum";
      return [{ id: `${tipo}-${i}`, tipo, marca, linha: tecnologia === "Comum" ? marca : `${marca} ${tecnologia}`, tecnologia, modelo,
        ah: numero(p.ah), cca: numero(p.cca), garantia: numero(p.garantia), medidas: texto(p.medidas), preco: numero(p.preco),
        descricao: texto(p.descricao), foto: foto(p.foto) }];
    });
  // Sem nenhum produto válido é quase certo que algo quebrou na planilha: melhor manter a versão anterior.
  if (!produtos.length) throw new Error("A aba Produtos não tem nenhum produto válido");
  saida.produtos = produtos;
  if (marcas?.length) saida.marcas = marcas.map((m) => texto(m.nome)).filter((m) => !escondidas.has(norm(m)));

  const linhas = tabela(abas, "Fotos das linhas", { tipo: "veiculo", nome: "linha", foto: "foto", descricao: "descricao" });
  if (linhas) saida.linhas = linhas.flatMap((l) => TIPOS[norm(l.tipo)] && texto(l.nome)
    ? [{ tipo: TIPOS[norm(l.tipo)], nome: norm(l.nome), foto: foto(l.foto), descricao: texto(l.descricao) }] : []);

  const textos = tabela(abas, "Textos", { campo: "campo", valor: "conteudo", secao: "parte" });
  if (textos) {
    saida.textos = {};
    for (const [secao, campo, chave, , vazio] of CAMPOS) {
      const l = textos.find((t) => norm(t.campo) === norm(campo) && (!texto(t.secao) || norm(t.secao) === norm(secao)));
      if (!l) continue;
      let v = vazio === "foto" ? (foto(l.valor) ?? "") : texto(l.valor);
      if ((chave === "whatsapp" || chave === "telefone") && v && !telefone(v)) continue; // número incompleto: mantém o anterior
      if (chave === "whatsapp" && v) saida.textos.whatsappNumero = telefone(v);
      if (chave === "telefone" && v) saida.textos.telefoneNumero = telefone(v);
      if (chave === "instagram") v = v.replace(/^.*instagram\.com\//i, "").replace(/[@/?].*$|\s/g, (m) => (m[0] === "@" ? m.slice(1) : ""));
      if (v || vazio === "some") saida.textos[chave] = v;
    }
  }

  const lista = (aba, colunas) => tabela(abas, aba, colunas)?.filter((x) => Object.keys(colunas).slice(0, -1).every((k) => texto(x[k])) && !naoMostrar(x.mostrar));
  const faq = lista("Perguntas", { p: "pergunta", r: "resposta", mostrar: "mostrar" });
  if (faq) saida.faq = faq.map((x) => ({ p: texto(x.p), r: texto(x.r) }));
  const dep = lista("Depoimentos", { t: "depoimento", mostrar: "mostrar" });
  if (dep) saida.depoimentos = dep.map((x) => texto(x.t));
  return saida;
}
