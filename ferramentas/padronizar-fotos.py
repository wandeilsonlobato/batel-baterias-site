"""Padroniza as fotos do catálogo: tira o fundo, recorta e centraliza todas no mesmo quadro.

Origem: fotos-origem/fNN.webp (as imagens do site antigo, códigos da planilha).
Saída:  public/img/produtos/<linha>.webp, 480x360, fundo transparente,
        produto ocupando a mesma área em todas.

Uso: py ferramentas/padronizar-fotos.py
"""
from collections import deque
from pathlib import Path
from PIL import Image, ImageFilter

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "fotos-origem"
SAIDA = RAIZ / "public" / "img" / "produtos"
QUADRO = (480, 360)
AREA = (400, 288)  # caixa máxima do produto dentro do quadro (~83% x 80%)

# código da planilha -> nome da imagem padronizada (uma imagem por linha; repetidas ficam de fora)
LINHAS = {
    "f01": "moura", "f02": "moura-agm", "f03": "moura-efb",
    "f04": "heliar-hgr60dd", "f05": "heliar-original", "f06": "heliar-free",
    "f08": "heliar-agm", "f09": "heliar-efb", "f10": "strada", "f15": "america",
    "f16": "duralight", "f17": "eletran", "f18": "zetta", "f19": "heliar-moto",
    "f21": "moura-moto", "f22": "eletran-caminhao", "f23": "heliar-rt100le",
    "f25": "heliar-caminhao", "f26": "moura-caminhao", "f28": "eletran-van",
    "f29": "heliar-hg95md", "f30": "heliar-freedom", "f31": "moura-estacionaria",
    "f32": "heliar-nobreak", "f33": "moura-nobreak",
}


def sem_fundo(im: Image.Image, tol: int = 14) -> Image.Image:
    """Apaga o fundo claro e liso a partir das bordas (flood fill), sem tocar no produto."""
    im = im.convert("RGBA")
    w, h = im.size
    px = im.load()
    ref = [px[x, y] for x, y in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1))]
    if all(p[3] < 20 for p in ref):
        return im  # já é transparente
    base = max(ref, key=lambda p: sum(p[:3]))
    perto = lambda p: p[3] < 20 or all(abs(p[i] - base[i]) <= tol for i in range(3))
    vis = bytearray(w * h)
    fila = deque()
    for x in range(w):
        fila += [(x, 0), (x, h - 1)]
    for y in range(h):
        fila += [(0, y), (w - 1, y)]
    while fila:
        x, y = fila.popleft()
        i = y * w + x
        if vis[i] or not perto(px[x, y]):
            continue
        vis[i] = 1
        px[x, y] = (255, 255, 255, 0)
        if x > 0: fila.append((x - 1, y))
        if x < w - 1: fila.append((x + 1, y))
        if y > 0: fila.append((x, y - 1))
        if y < h - 1: fila.append((x, y + 1))
    # suaviza a borda do recorte
    a = im.getchannel("A").filter(ImageFilter.GaussianBlur(0.6))
    im.putalpha(a)
    return im


def padronizar(origem: Path, destino: Path) -> None:
    im = sem_fundo(Image.open(origem))
    caixa = im.getchannel("A").point(lambda p: 255 if p > 24 else 0).getbbox()
    im = im.crop(caixa)
    escala = min(AREA[0] / im.width, AREA[1] / im.height)
    im = im.resize((round(im.width * escala), round(im.height * escala)), Image.LANCZOS)
    quadro = Image.new("RGBA", QUADRO, (255, 255, 255, 0))
    # centraliza na horizontal e apoia um pouco abaixo do centro (todas na mesma "linha de chão")
    x = (QUADRO[0] - im.width) // 2
    y = QUADRO[1] - im.height - (QUADRO[1] - AREA[1]) // 2
    quadro.alpha_composite(im, (x, y))
    quadro.save(destino, "WEBP", quality=88, method=6)


if __name__ == "__main__":
    SAIDA.mkdir(parents=True, exist_ok=True)
    for cod, nome in LINHAS.items():
        padronizar(ORIGEM / f"{cod}.webp", SAIDA / f"{nome}.webp")
        print(cod, "->", nome)
