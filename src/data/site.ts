import { useSyncExternalStore } from "react";
import padrao from "./padrao.json";

/**
 * Conteúdo do site. Quem manda é a planilha da Batel (lida em /api/site, ver planilha/ler.js).
 * padrao.json é a cópia usada enquanto ela carrega ou se estiver fora do ar.
 */
export type CategoriaId = "carro" | "moto" | "utilitario" | "pesado";
export type Produto = {
  id: string; tipo: CategoriaId; marca: string; linha: string; tecnologia: "Comum" | "EFB" | "AGM"; modelo: string;
  ah: number | null; cca: number | null; garantia: number | null; medidas: string; preco: number | null; descricao: string; foto: string | null;
};
type FotoLinha = { tipo: CategoriaId; nome: string; foto: string | null; descricao: string };
type Fotos = Partial<Record<"fotoTopo" | "fotoCarro" | "fotoMoto" | "fotoVan" | "fotoCaminhao", string>>;
export type Site = {
  produtos: Produto[]; marcas: string[]; linhas: FotoLinha[];
  textos: typeof padrao.textos & Fotos; faq: { p: string; r: string }[]; depoimentos: string[];
};

const PADRAO = padrao as unknown as Site;
const CHAVE = "batel-site";
const juntar = (d: Partial<Site>): Site => ({ ...PADRAO, ...d, textos: { ...PADRAO.textos, ...d.textos } });

const guardado = (): Site => {
  try {
    const d = JSON.parse(localStorage.getItem(CHAVE) ?? "null");
    return Array.isArray(d?.produtos) ? juntar(d) : PADRAO;
  } catch { return PADRAO; }
};

let atual = guardado();
const ouvintes = new Set<() => void>();
export const siteAtual = () => atual;
export const useSite = () => useSyncExternalStore((f) => { ouvintes.add(f); return () => ouvintes.delete(f); }, siteAtual);

/** Busca a versão mais nova da planilha. Se falhar, o site segue com o que já tem. */
export async function atualizarSite() {
  try {
    const r = await fetch("/api/site");
    if (!r.ok) return;
    const { ligada, ...d } = await r.json();
    if (!ligada || !Array.isArray(d.produtos) || !d.produtos.length) return;
    atual = juntar(d);
    ouvintes.forEach((f) => f());
    localStorage.setItem(CHAVE, JSON.stringify(d));
  } catch { /* sem conexão ou sem armazenamento: nada a fazer */ }
}
