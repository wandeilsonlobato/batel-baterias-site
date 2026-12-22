import lista from "./produtos.json";

/** Gerado a partir da planilha da Batel (ferramentas/gerar-catalogo.py no projeto do site). */
export type Produto = {
  id: string;
  categoria: "Carro" | "Moto" | "Caminhão" | "Van" | "Estacionária" | "Nobreak";
  marca: string;
  modelo: string;
  ah: number;
  cca: number | null;
  /** null = a loja ainda não informou; o site omite o campo. */
  garantia: number | null;
  medidas: string | null;
  peso: number | null;
  fabricante: string;
  tecnologia: "Comum" | "EFB" | "AGM";
  preco: number | null;
  /** Imagem padronizada da linha (ou do modelo); null quando não há foto adequada. */
  foto: string | null;
};

/**
 * Marcas mostradas no site. A loja costuma rotacionar marcas: para trocar, edite só esta lista.
 * Os dados das outras marcas continuam guardados em produtos.json.
 */
export const MARCAS = ["Moura", "Heliar", "Zetta"] as const;
export type Marca = (typeof MARCAS)[number];

/** "Moura AGM" e "Moura EFB" são linhas da marca Moura. */
const marcaDe = (p: Produto) => MARCAS.find((m) => p.marca === m || p.marca.startsWith(`${m} `));

export const PRODUTOS = (lista as Produto[]).filter(marcaDe);

/** As quatro categorias pedidas, mapeadas para as categorias da planilha. */
export const CATEGORIAS = [
  { id: "carro", titulo: "Baterias para carros", curto: "Carros", planilha: ["Carro"], foto: "/img/fotos/carro.webp",
    texto: "Linhas comuns e start-stop (EFB e AGM) para carros de passeio." },
  { id: "moto", titulo: "Baterias para motos", curto: "Motos", planilha: ["Moto"], foto: "/img/fotos/moto.webp",
    texto: "Baterias seladas para motos de baixa e alta cilindrada." },
  { id: "utilitario", titulo: "Baterias para utilitários", curto: "Utilitários", planilha: ["Van"], foto: "/img/fotos/van.webp",
    texto: "Mais capacidade para vans e utilitários que rodam o dia inteiro." },
  { id: "pesado", titulo: "Baterias para veículos pesados", curto: "Pesados", planilha: ["Caminhão"], foto: "/img/fotos/caminhao.webp",
    texto: "Alta capacidade de partida para caminhões e ônibus." },
] as const;

export type CategoriaId = (typeof CATEGORIAS)[number]["id"];

export const doCategoria = (id: CategoriaId) => {
  const c = CATEGORIAS.find((x) => x.id === id)!;
  return PRODUTOS.filter((p) => (c.planilha as readonly string[]).includes(p.categoria));
};

export const nomeProduto = (p: Produto) => `${p.marca} ${p.modelo}`;

/** Modelos com foto própria (enviada pela loja); os demais mostram só a imagem da linha. */
const COM_FOTO = new Set(["zetta-z45d", "zetta-z50ed", "zetta-z60d", "zetta-z70d", "zetta-z100he", "zetta-z150bd"]);
export const temFotoPropria = (p: Produto) => COM_FOTO.has(p.id) && p.foto !== null;

export type Linha = { nome: string; marca: Marca; tecnologia: Produto["tecnologia"]; foto: string | null; modelos: Produto[] };

/** Imagem de capa quando a linha tem mais de uma foto (padrão em CATALOGO-IMAGENS.md). */
const CAPA: Record<string, string> = {
  "carro:Heliar": "img/produtos/heliar-original.webp",
  "carro:Zetta": "img/produtos/zetta-z60d.webp",
  "pesado:Zetta": "img/produtos/zetta-z150bd.webp",
  "pesado:Heliar": "img/produtos/heliar-caminhao.webp",
};

/** Agrupa os modelos de um tipo de veículo por linha (Moura, Moura AGM...), na ordem de MARCAS. */
export const linhasDe = (id: CategoriaId): Linha[] => {
  const grupos = new Map<string, Produto[]>();
  for (const p of doCategoria(id)) grupos.set(p.marca, [...(grupos.get(p.marca) ?? []), p]);
  return [...grupos]
    .map(([nome, ps]) => ({
      nome, marca: marcaDe(ps[0])!, tecnologia: ps[0].tecnologia,
      foto: CAPA[`${id}:${nome}`] ?? ps[0].foto,
      modelos: [...ps].sort((a, b) => a.ah - b.ah),
    }))
    .sort((a, b) => MARCAS.indexOf(a.marca) - MARCAS.indexOf(b.marca));
};
