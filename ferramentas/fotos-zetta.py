"""Fotos da Zetta enviadas pela loja (WhatsApp, 22/12/2026) no padrão do catálogo.

Uso: py ferramentas/fotos-zetta.py   (lê fotos-whatsapp/, que fica fora do Git)
"""
import importlib.util
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

spec = importlib.util.spec_from_file_location("pad", Path(__file__).with_name("padronizar-fotos.py"))
pad = importlib.util.module_from_spec(spec); spec.loader.exec_module(pad)
ENTRADA = pad.RAIZ / "fotos-whatsapp"

# arquivo -> (recorte da captura, tolerância do fundo)
FOTOS = {
    "z70d": ((4, 4, 1156, 721), 10), "z50ed": ((4, 4, 1156, 721), 10),
    "z100he": ((4, 4, 1156, 721), 10), "z150bd": ((4, 70, 1151, 724), 6),
    "z60d": ((233, 20, 927, 713), 7),
}
# fundo cinza em degradê: contorno marcado à mão
Z45 = [(326, 111), (829, 110), (836, 138), (859, 147), (861, 196), (884, 235), (884, 268), (872, 292), (866, 460),
       (872, 632), (860, 640), (860, 657), (317, 657), (315, 641), (305, 636), (309, 460), (299, 296), (291, 270),
       (291, 238), (311, 205), (313, 142)]

def salvar(im, nome):
    tmp = ENTRADA / f"_{nome}.png"; im.save(tmp)
    pad.padronizar(tmp, pad.SAIDA / f"zetta-{nome}.webp"); tmp.unlink()

for nome, (caixa, tol) in FOTOS.items():
    salvar(pad.sem_fundo(Image.open(ENTRADA / f"{nome}.jpg").crop(caixa), tol), nome)
im = Image.open(ENTRADA / "z45d.jpg").convert("RGBA")
m = Image.new("L", im.size, 0); ImageDraw.Draw(m).polygon(Z45, fill=255)
im.putalpha(m.filter(ImageFilter.GaussianBlur(1))); salvar(im, "z45d")
