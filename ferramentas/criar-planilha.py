"""Cria a planilha que controla o site, com os dados que estão nele hoje.

Uso: py ferramentas/criar-planilha.py   (gera planilha/Site Batel Baterias.xlsx)
Só serve para começar: depois que a planilha estiver no Google, quem manda é ela.
"""
import json
from pathlib import Path
from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

RAIZ = Path(__file__).resolve().parent.parent
SAIDA = RAIZ / "planilha" / "Site Batel Baterias.xlsx"
CAMPOS = json.loads((RAIZ / "planilha/campos.js").read_text("utf-8").split("export default", 1)[1])
TIPOS = {"Carro": "Carro", "Moto": "Moto", "Van": "Van", "Caminhão": "Caminhão"}
ATIVAS = ["Moura", "Heliar", "Zetta"]
CAPA = {("Carro", "Heliar"): "heliar-original", ("Carro", "Zetta"): "zetta-z60d", ("Caminhão", "Zetta"): "zetta-z150bd", ("Caminhão", "Heliar"): "heliar-caminhao"}
ULTIMA = 400  # linhas prontas para produtos novos

FAQ = [
    ("Como faço para solicitar um orçamento?", "Escolha o tipo de veículo, escreva o modelo e o ano e toque em “Enviar no WhatsApp”. A conversa abre com a mensagem pronta; é só enviar."),
    ("Como saber qual bateria meu veículo utiliza?", "Envie no WhatsApp a marca, o modelo e o ano do veículo, ou uma foto da etiqueta da bateria atual. A equipe indica as opções compatíveis."),
    ("Quais tipos de baterias estão disponíveis?", "Baterias Moura, Heliar e Zetta para carros e veículos pesados, e Moura e Heliar para carros com start-stop, motos e utilitários. A disponibilidade de cada modelo é confirmada no atendimento."),
    ("O que é preço à base de troca?", "É o preço para quem entrega a bateria usada na compra. Se você não tiver a bateria antiga, avise no atendimento para receber o valor correto."),
    ("Quais são as formas de pagamento?", "As formas de pagamento e o parcelamento são informados no atendimento, pelo WhatsApp ou na loja."),
    ("Como chegar à loja?", "A loja fica na Rua Mogeiro, 407, em Vila Perus, São Paulo. Use o botão “Como chegar” na seção de localização para abrir a rota no Google Maps."),
]
DEPOIMENTOS = ["Muito bom atendimento. Preços bons e facilidade no pagamento.",
               "Uma loja muito organizada, e bem localizada, ótimo atendimento e variedade.", "Muito atenciosos e preço bacana!"]

F = "Arial"
VERM, PRETO, GELO = "C71920", "171515", "F0F1F4"
fina = Side(style="thin", color="D9DBE0")
BORDA = Border(bottom=fina)
wb = Workbook()


def aba(nome, titulo, dica, cab, larguras, cor=VERM):
    ws = wb.create_sheet(nome)
    ws.sheet_view.showGridLines = False
    ws.sheet_properties.tabColor = cor
    ws["A1"], ws["A2"] = titulo, dica
    ws["A1"].font, ws["A2"].font = Font(name=F, size=15, bold=True, color=PRETO), Font(name=F, size=10, color="55575E")
    ws.row_dimensions[1].height, ws.row_dimensions[2].height, ws.row_dimensions[3].height = 28, 20, 24
    for i, (c, l) in enumerate(zip(cab, larguras), 1):
        x = ws.cell(3, i, c)
        x.font, x.fill = Font(name=F, size=10, bold=True, color="FFFFFF"), PatternFill("solid", fgColor=PRETO)
        x.alignment = Alignment(vertical="center")
        ws.column_dimensions[x.column_letter].width = l
    ws.freeze_panes = "A4"
    return ws


def linha(ws, r, valores, quebra=()):
    for i, v in enumerate(valores, 1):
        c = ws.cell(r, i, v)
        c.font, c.border = Font(name=F, size=10, color=PRETO), BORDA
        c.alignment = Alignment(vertical="top" if quebra else "center", wrap_text=i in quebra)


def opcoes(ws, faixa, lista, rigido=True, aviso="Escolha uma opção da lista."):
    dv = DataValidation(type="list", formula1=lista, allow_blank=True, showErrorMessage=rigido, error=aviso, errorTitle="Valor não aceito")
    ws.add_data_validation(dv); dv.add(faixa)


# ---------- Produtos
dados = [p for p in json.loads((RAIZ / "src/data/produtos.json").read_text("utf-8")) if p["categoria"] in TIPOS]
marca_de = lambda p: p["marca"].removesuffix(" AGM").removesuffix(" EFB")
marcas = ATIVAS + sorted({marca_de(p) for p in dados} - set(ATIVAS))
dados.sort(key=lambda p: (marcas.index(marca_de(p)), list(TIPOS).index(p["categoria"]), ["Comum", "AGM", "EFB"].index(p["tecnologia"]), p["ah"]))
ws = aba("Produtos", "Produtos", "Uma bateria por linha. Preço vazio = não aparece preço. Para incluir uma nova, escreva na primeira linha vazia.",
         ["Mostrar", "Veículo", "Marca", "Linha", "Modelo", "Ah", "CCA", "Garantia (meses)", "Medidas (cm)", "Preço (R$)", "Descrição", "Foto (link)", "Situação"],
         [10, 12, 12, 10, 14, 7, 7, 16, 22, 12, 38, 30, 24])
for r in range(4, ULTIMA + 1):
    p = dados[r - 4] if r - 4 < len(dados) else None
    propria = p and p["foto"] and p["foto"].startswith("img/produtos/zetta-")
    linha(ws, r, ["Sim", p["categoria"], marca_de(p), p["tecnologia"], p["modelo"], p["ah"], p["cca"], p["garantia"], p["medidas"], p["preco"], None,
                  Path(p["foto"]).stem if propria else None] if p else [None] * 12)
    c = ws.cell(r, 13, f'=IF(COUNTA(B{r}:L{r})=0,"",IF(B{r}="","Falta o veículo",IF(C{r}="","Falta a marca",IF(E{r}="","Falta o modelo",'
                       f'IF(AND(J{r}<>"",NOT(ISNUMBER(J{r}))),"Preço: use só números",IF(A{r}="Não","Escondido",'
                       f'IF(COUNTIFS(Marcas!$A$4:$A$40,C{r},Marcas!$B$4:$B$40,"Não")>0,"Marca escondida","No site")))))))')
    c.font, c.border, c.fill = Font(name=F, size=10, color="55575E"), BORDA, PatternFill("solid", fgColor=GELO)
    ws.cell(r, 10).number_format = "#,##0.00"
    for col in (6, 7, 8):
        ws.cell(r, col).alignment = Alignment(horizontal="center", vertical="center")
f = lambda col: f"{col}4:{col}{ULTIMA}"
opcoes(ws, f("A"), '"Sim,Não"'); opcoes(ws, f("B"), '"Carro,Moto,Van,Caminhão"'); opcoes(ws, f("D"), '"Comum,EFB,AGM"')
opcoes(ws, f("C"), "Marcas!$A$4:$A$40", rigido=False)
ws.conditional_formatting.add(f("M"), FormulaRule(formula=['OR(LEFT($M4,5)="Falta",LEFT($M4,6)="Preço:")'], font=Font(color="FFFFFF", bold=True), fill=PatternFill("solid", bgColor=VERM)))
ws.conditional_formatting.add(f("M"), FormulaRule(formula=['$M4="No site"'], font=Font(color="1B7A3D", bold=True)))
ws.conditional_formatting.add(f"A4:L{ULTIMA}", FormulaRule(formula=['OR($M4="Escondido",$M4="Marca escondida")'], font=Font(color="A0A3AB")))
ws.auto_filter.ref = f"A3:M{ULTIMA}"
ws.freeze_panes = "F4"

# ---------- Marcas
wm = aba("Marcas", "Marcas", "Troque para Não e a marca inteira sai do site. A ordem daqui é a ordem do site.", ["Marca", "Mostrar"], [24, 12])
for i in range(37):
    linha(wm, 4 + i, [marcas[i], "Sim" if marcas[i] in ATIVAS else "Não"] if i < len(marcas) else [None, None])
opcoes(wm, "B4:B40", '"Sim,Não"')

# ---------- Fotos das linhas
wl = aba("Fotos das linhas", "Fotos das linhas", "A foto grande de cada cartão do site. Cole um link do Google Drive no lugar do nome para trocar.",
         ["Veículo", "Linha", "Foto (link)", "Descrição"], [14, 18, 44, 44])
vistas = {}
for p in dados:
    vistas.setdefault((p["categoria"], p["marca"]), p["foto"])
r = 4
for (tipo, nome), ft in vistas.items():
    linha(wl, r, [tipo, nome, CAPA.get((tipo, nome)) or (Path(ft).stem if ft else None), None]); r += 1
for r in range(r, 61):
    linha(wl, r, [None] * 4)
opcoes(wl, "A4:A60", '"Carro,Moto,Van,Caminhão"')

# ---------- Textos
FIM = {"volta": "Volta o texto original", "some": "Sai do site", "foto": "Fica a foto atual"}
wt = aba("Textos", "Textos, contato e fotos do site", "Mude só a coluna Conteúdo. As outras colunas dizem ao site onde colocar cada texto.",
         ["Parte do site", "Campo", "Conteúdo", "Se ficar vazio"], [24, 34, 90, 24])
for i, (secao, campo, _, valor, vazio) in enumerate(CAMPOS, 4):
    linha(wt, i, [secao, campo, valor or None, FIM[vazio]], quebra=(3,))
    wt.cell(i, 3).fill, wt.cell(i, 3).number_format = PatternFill("solid", fgColor="FFF9E5"), "@"
    for col in (1, 2, 4):
        wt.cell(i, col).font = Font(name=F, size=10, color="55575E")
    wt.row_dimensions[i].height = 14 * (1 + len(valor) // 95) + 6

# ---------- Perguntas e depoimentos
wp = aba("Perguntas", "Perguntas frequentes", "A ordem daqui é a ordem do site.", ["Pergunta", "Resposta", "Mostrar"], [46, 96, 12])
for i in range(27):
    linha(wp, 4 + i, [*FAQ[i], "Sim"] if i < len(FAQ) else [None] * 3, quebra=(1, 2))
    if i < len(FAQ): wp.row_dimensions[4 + i].height = 34
opcoes(wp, "C4:C30", '"Sim,Não"')
wd = aba("Depoimentos", "Depoimentos", "Use apenas avaliações verdadeiras, copiadas do Google.", ["Depoimento", "Mostrar"], [96, 12])
for i in range(17):
    linha(wd, 4 + i, [DEPOIMENTOS[i], "Sim"] if i < len(DEPOIMENTOS) else [None] * 2, quebra=(1,))
opcoes(wd, "B4:B20", '"Sim,Não"')

# ---------- Como usar
wc = wb["Sheet"]; wc.title = "Como usar"
wc.sheet_view.showGridLines = False
wc.sheet_properties.tabColor = PRETO
wc.column_dimensions["A"].width, wc.column_dimensions["B"].width = 34, 100
wc["A1"] = "Como mudar o site da Batel Baterias"
wc["A1"].font = Font(name=F, size=16, bold=True, color=PRETO); wc.row_dimensions[1].height = 32
wc["A2"] = "Mude a célula e espere uns 10 segundos. Depois volte ao site ou atualize a página. Não precisa salvar."
wc["A2"].font = Font(name=F, size=11, color="55575E")
AJUDA = [
    ("Mudar ou colocar um preço", "Aba Produtos, coluna Preço. Escreva só o número: 410 ou 410,50. Apague o número para tirar o preço do site."),
    ("Esconder uma bateria", "Aba Produtos, coluna Mostrar: troque Sim por Não. Para voltar, troque para Sim."),
    ("Esconder uma marca inteira", "Aba Marcas: troque para Não. Todas as baterias dela saem do site de uma vez."),
    ("Colocar uma bateria nova", "Aba Produtos: escreva na primeira linha vazia. Veículo, marca e modelo são obrigatórios; o resto pode ficar vazio."),
    ("Colocar uma marca nova", "Escreva o nome na aba Marcas com Sim e depois inclua as baterias na aba Produtos."),
    ("Conferir se está certo", "Aba Produtos, coluna Situação: verde é No site; vermelho diz o que falta. Não escreva nessa coluna."),
    ("Trocar a foto de uma bateria", "Aba Produtos, coluna Foto: cole o link da foto. Ela aparece na lista de modelos."),
    ("Trocar a foto grande do cartão", "Aba Fotos das linhas: cole o link da foto no lugar do nome."),
    ("Como pegar o link da foto", "Coloque a foto na pasta Fotos do site, no Google Drive. Abra o menu da foto (três pontinhos), Compartilhar, Copiar link, e cole na planilha."),
    ("A foto não apareceu", "A pasta Fotos do site precisa estar como Qualquer pessoa com o link, Leitor. Não cole a imagem dentro da célula: o site só lê o link."),
    ("Mudar telefone, endereço, horário", "Aba Textos, parte Contato. O WhatsApp muda em todos os botões do site; escreva com DDD."),
    ("Mudar títulos e textos", "Aba Textos, coluna Conteúdo."),
    ("Errei, e agora?", "No Google Planilhas: Arquivo, Histórico de versões, Ver histórico de versões. Dá para voltar a qualquer dia."),
    ("Não faça", "Não mude o nome das abas nem os títulos das colunas (linha preta). O site usa esses nomes para achar as informações."),
]
for i, (q, a) in enumerate(AJUDA, 4):
    linha(wc, i, [q, a], quebra=(1, 2)); wc.cell(i, 1).font = Font(name=F, size=11, bold=True, color=VERM)
    wc.cell(i, 2).font = Font(name=F, size=11, color=PRETO); wc.row_dimensions[i].height = 34

SAIDA.parent.mkdir(exist_ok=True)
wb.save(SAIDA)
print(SAIDA.name, "|", len(dados), "produtos |", len(vistas), "linhas |", len(CAMPOS), "textos")
