import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** No computador, /api/... roda aqui mesmo e lê a planilha da pasta planilha/. Na Vercel, quem atende é a pasta api/. */
const apiLocal = (): Plugin => ({
  name: "api-local",
  configureServer(server) {
    if (!process.env.PLANILHA_ID) process.env.PLANILHA_ARQUIVO ??= "planilha/Site Batel Baterias.xlsx";
    server.middlewares.use(async (req, res, next) => {
      const nome = req.url?.match(/^\/api\/(site|foto)(\?|$)/)?.[1];
      if (!nome) return next();
      const { GET } = await import(new URL(`./api/${nome}.js`, import.meta.url).href);
      const r: Response = await GET(new Request(`http://localhost${req.url}`));
      res.statusCode = r.status;
      r.headers.forEach((v, k) => res.setHeader(k, v));
      res.end(Buffer.from(await r.arrayBuffer()));
    });
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), apiLocal()],
  server: { port: 5620, strictPort: true },
});
