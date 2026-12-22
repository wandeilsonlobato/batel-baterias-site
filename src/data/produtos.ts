import lista from "./produtos.json";

/** Gerado a partir da planilha da Batel (ferramentas/gerar-catalogo.py no projeto do site). */
export type Produto = {
  id: string;
  categoria: "Carro" | "Moto" | "Caminhão" | "Van" | "Estacionária" | "Nobreak";
  marca: string;
  modelo: string;
  ah: number;
  cca: number | null;
  garantia: number;
  medidas: string;
  peso: number;
  fabricante: string;
  tecnologia: "Comum" | "EFB" | "AGM";
  preco: number | null;
  foto: string;
};

export const PRODUTOS = lista as Produto[];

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

/**
 * Modelos cuja foto é do próprio modelo (pelo nome do arquivo de origem no site antigo).
 * Os demais usam uma foto da linha/marca e o card avisa isso.
 */
const FOTO_DO_MODELO = new Set([
  "heliar-hgr60dd", "heliar-hg45bd", "heliar-hf48bd", "heliar-htz6l", "heliar-htz7l",
  "heliar-rt100le", "heliar-hg95md", "strada-st60dd", "strada-150",
]);
export const fotoDoModelo = (p: Produto) => FOTO_DO_MODELO.has(p.id);
