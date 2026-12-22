# Batel Baterias — site

Landing page da Batel Baterias (Vila Perus, São Paulo). React + TypeScript + Vite + Tailwind CSS 4.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5620
npm run build    # gera a pasta dist/
```

## Onde editar

- `src/config/empresa.ts`: WhatsApp (`WHATSAPP_NUMBER`), telefone, endereço, horário, links e mensagens prontas.
- `src/data/conteudo.ts`: diferenciais, depoimentos e perguntas frequentes.
- `src/data/produtos.json`: catálogo de baterias (gerado da planilha da Batel).
- `public/img/fotos/CREDITOS.txt`: origem das fotos (Unsplash).
- `CATALOGO-IMAGENS.md`: padrão das imagens do catálogo; `py ferramentas/padronizar-fotos.py` gera as imagens a partir de `fotos-origem/`.
