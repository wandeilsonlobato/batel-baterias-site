/** Guarda dentro do site uma cópia dos dados da planilha, usada se a planilha estiver fora do ar. Uso: node ferramentas/gerar-padrao.mjs [arquivo.xlsx] */
import { readFile, writeFile } from "node:fs/promises";
import { lerPlanilha } from "../planilha/ler.js";
const d = await lerPlanilha(await readFile(process.argv[2] ?? "planilha/Site Batel Baterias.xlsx"));
await writeFile("src/data/padrao.json", JSON.stringify(d, null, 1) + "\n");
console.log(d.produtos.length, "produtos,", d.marcas, d.linhas.length, "linhas,", Object.keys(d.textos).length, "textos,", d.faq.length, "perguntas,", d.depoimentos.length, "depoimentos");
