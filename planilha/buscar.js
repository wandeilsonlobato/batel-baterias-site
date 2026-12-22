/** Busca a planilha (Google ou, no computador de desenvolvimento, o arquivo local) e guarda por 20 segundos. */
import { readFile } from "node:fs/promises";
import { lerPlanilha } from "./ler.js";

let guardada = null, quando = 0;

export async function buscarSite() {
  const local = process.env.PLANILHA_ARQUIVO;
  const id = (process.env.PLANILHA_ID ?? "").match(/\/d\/([\w-]+)/)?.[1] ?? process.env.PLANILHA_ID;
  if (!local && !id) return null;
  if (guardada && Date.now() - quando < (local ? 0 : 20_000)) return guardada;
  try {
    let arquivo;
    if (local) arquivo = await readFile(local);
    else {
      const r = await fetch(`https://docs.google.com/spreadsheets/d/${id}/export?format=xlsx`, { signal: AbortSignal.timeout(8000) });
      if (!r.ok || !/spreadsheetml/.test(r.headers.get("content-type") ?? "")) throw new Error(`Google respondeu ${r.status}: confira se a planilha está com acesso "Qualquer pessoa com o link"`);
      arquivo = Buffer.from(await r.arrayBuffer());
    }
    guardada = await lerPlanilha(arquivo);
    quando = Date.now();
  } catch (e) {
    console.error("[planilha]", e);
    if (!guardada) throw e;
  }
  return guardada;
}
