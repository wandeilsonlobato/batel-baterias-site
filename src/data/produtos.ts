import { siteAtual, type CategoriaId, type Produto, type Site } from "./site";

export type { CategoriaId, Produto };
export const TIPOS: CategoriaId[] = ["carro", "moto", "utilitario", "pesado"];

/** Um cartão do catálogo: todos os modelos de uma linha (Moura, Moura AGM...) para um tipo de veículo. */
export type Linha = { nome: string; marca: string; tecnologia: Produto["tecnologia"]; foto: string | null; descricao: string; modelos: Produto[] };

export const nomeProduto = (p: Produto) => `${p.linha} ${p.modelo}`;
export const reais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Agrupa por linha, na ordem das marcas da planilha (marca fora da lista vai para o fim). */
export const linhasDe = (tipo: CategoriaId, site: Site = siteAtual()): Linha[] => {
  const grupos = new Map<string, Produto[]>();
  for (const p of site.produtos) if (p.tipo === tipo) grupos.set(p.linha, [...(grupos.get(p.linha) ?? []), p]);
  const ordem = (m: string) => { const i = site.marcas.indexOf(m); return i < 0 ? site.marcas.length : i; };
  const simples = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  return [...grupos]
    .map(([nome, ps]) => {
      const extra = site.linhas.find((l) => l.tipo === tipo && l.nome === simples(nome));
      return {
        nome, marca: ps[0].marca, tecnologia: ps[0].tecnologia, descricao: extra?.descricao ?? "",
        foto: extra?.foto ?? ps.find((p) => p.foto)?.foto ?? null,
        modelos: [...ps].sort((a, b) => (a.ah ?? 0) - (b.ah ?? 0)),
      };
    })
    .sort((a, b) => ordem(a.marca) - ordem(b.marca) || a.marca.localeCompare(b.marca));
};
