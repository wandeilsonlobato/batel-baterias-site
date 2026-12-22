# Padrão de imagens do catálogo

O catálogo usa **imagens representativas por linha**. Não é preciso ter uma foto exclusiva de cada modelo, mas toda imagem segue as regras abaixo.

## Regras

1. **Imagem do modelo primeiro.** Se existe uma imagem oficial do próprio modelo, ela é usada, e o card não mostra aviso.
2. **Sem imagem do modelo, foto da mesma linha.** Os cartões são por linha, com o aviso "Imagens ilustrativas de cada linha" no fim do catálogo.
3. **Marca sempre certa.** Um produto nunca aparece com a imagem de outra marca.
4. **Uma imagem por linha.** Uma imagem não é reaproveitada em outra linha (carro × caminhão, Original × Free etc.). Se a linha não tem imagem adequada, o card mostra "Foto indisponível", sem foto.
5. **Mesmo tratamento em todas.** Quadro 480×360, fundo transparente, produto centralizado e apoiado na mesma base, ocupando no máximo 400×288. O script `ferramentas/padronizar-fotos.py` faz isso.
6. **Nada inventado.** Não se criam embalagens, rótulos, logotipos ou montagens. Só entram imagens reais do produto ou da linha.

## Como adicionar ou trocar uma imagem

1. Coloque a imagem original em `fotos-origem/` (PNG, JPG ou WEBP, de preferência com fundo liso).
2. Adicione a imagem em `LINHAS` no script e rode `py ferramentas/padronizar-fotos.py`.
3. Aponte o `foto` dos produtos para `img/produtos/<nome>.webp` em `src/data/produtos.json`.
4. As marcas exibidas ficam na lista `MARCAS` (`src/data/produtos.ts`). A foto de capa de uma linha com várias imagens fica em `CAPA`, no mesmo arquivo.

## Situação atual (25 imagens, 108 produtos)

| Imagem | Usada em | Tipo |
|---|---|---|
| heliar-hgr60dd | Heliar HGR60DD | do modelo |
| heliar-free | Heliar HF48BD (do modelo) e HF60DD (da linha Free) | modelo / linha |
| heliar-rt100le | Heliar RT100LE | do modelo |
| heliar-hg95md | Heliar HG95MD (do modelo); HG75LD, HG75LE, HG90LD e HG90LE (da linha Original) | modelo / linha |
| heliar-original | Heliar HG45BD e HG50JD | linha |
| heliar-agm, heliar-efb | Heliar AGM e EFB de carro | linha |
| heliar-moto | Heliar de moto (HTZ6L, HTZ7L, HTX7A-BS, HT12A-BS e HTX12-BS) | linha |
| heliar-caminhao | Heliar HFT150TD, HFT180TD, RT200TD e RT225TE | linha (Frota) |
| heliar-freedom, heliar-nobreak | Estacionárias e nobreaks Heliar (fora do catálogo do site) | linha |
| moura | Moura de carro e de van | linha |
| moura-agm, moura-efb, moura-moto, moura-caminhao | Linhas Moura | linha |
| moura-estacionaria, moura-nobreak | Estacionárias e nobreaks Moura (fora do catálogo do site) | linha |
| strada | Strada de carro | linha |
| america, duralight, eletran, zetta | Linhas de carro de cada marca | linha |
| eletran-van, eletran-caminhao | Eletran de van e de caminhão | linha |
| (sem foto) | Strada 100 e 150 (caminhão) | foto indisponível |

## Pendências para conferir com a Batel

- **Strada de caminhão (100 e 150):** o site antigo usava a mesma imagem da Strada de carro. Ela saiu (regra 4) até haver uma imagem da linha de caminhão.
- **Heliar HFT150TD e HFT180TD:** usam a imagem da linha Heliar Frota. Confirmar se a linha "HFT" é visualmente a mesma.
- **Heliar Freedom DF1500 a DF4001:** a única imagem disponível tem a etiqueta "DF1000". Hoje essas baterias não aparecem no site.
- **América × Strada:** os 5 modelos "América" têm códigos ST, da Strada. É a troca de marcas que a planilha marca como "Conferir".
