import { buscarSite } from "../planilha/buscar.js";

/** Entrega uma foto do Google Drive em tamanho leve. Só atende fotos citadas na planilha. */
export async function GET(request) {
  const id = new URL(request.url).searchParams.get("id") ?? "";
  const nao = (status) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });
  if (!/^[\w-]{20,}$/.test(id)) return nao(400);
  try {
    if (!JSON.stringify(await buscarSite()).includes(`"/api/foto?id=${id}"`)) return nao(404);
    const r = await fetch(`https://drive.google.com/thumbnail?id=${id}&sz=w1200`, { signal: AbortSignal.timeout(8000) });
    const tipo = r.headers.get("content-type") ?? "";
    if (!r.ok || !/^image\/(png|jpe?g|webp|gif|avif)/.test(tipo)) return nao(404);
    return new Response(await r.arrayBuffer(), { headers: { "Content-Type": tipo, "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=86400, s-maxage=604800" } });
  } catch {
    return nao(502);
  }
}
