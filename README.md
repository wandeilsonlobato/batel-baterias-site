# Batel Baterias — site

Landing page da Batel Baterias (Vila Perus, São Paulo). React + TypeScript + Vite + Tailwind CSS 4.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5620
npm run build    # gera a pasta dist/
```

## Onde editar

O conteúdo (preços, produtos, marcas, fotos, textos, contato) vem de uma **planilha Google**, lida por `/api/site`.

- `planilha/Site Batel Baterias.xlsx`: modelo da planilha, com instruções na aba "Como usar". No `npm run dev` o site lê este arquivo.
- `PLANILHA_ID` (variável de ambiente na Vercel): link ou código da planilha Google. Ela precisa estar como "Qualquer pessoa com o link: Leitor". Sem a variável, o site usa `src/data/padrao.json`.
- `planilha/ler.js` interpreta a planilha; `planilha/campos.js` lista os campos da aba Textos; `api/foto.js` entrega as fotos do Google Drive.
- `ferramentas/criar-planilha.py` recria o modelo; `node ferramentas/gerar-padrao.mjs [arquivo.xlsx]` atualiza a cópia de segurança `padrao.json`.
- `src/config/empresa.ts`: mensagens prontas do WhatsApp.
- `public/img/fotos/CREDITOS.txt`: origem das fotos (Unsplash).
- `CATALOGO-IMAGENS.md`: padrão das imagens do catálogo; `py ferramentas/padronizar-fotos.py` gera as imagens a partir de `fotos-origem/`.
