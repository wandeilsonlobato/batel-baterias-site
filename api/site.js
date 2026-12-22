import { buscarSite } from "../planilha/buscar.js";

/** Dados do site vindos da planilha. Sem planilha ligada responde { ligada: false } e o site usa os dados guardados nele. */
export async function GET() {
  try {
    const dados = await buscarSite();
    return Response.json(dados ? { ligada: true, ...dados } : { ligada: false },
      { headers: { "Cache-Control": "public, max-age=0, s-maxage=30, stale-while-revalidate=30" } });
  } catch {
    return Response.json({ erro: "planilha indisponível" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
