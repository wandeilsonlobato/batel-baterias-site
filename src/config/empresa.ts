/** Dados fixos da loja. Telefone, endereço, horário e textos vêm da planilha (src/data/site.ts). */
export const LINK_AVALIACOES = "https://www.google.com/search?q=batel+baterias+sao+paulo";

type Endereco = { rua: string; bairro: string; cidade: string; uf: string };
const local = (e: Endereco) => encodeURIComponent(`${e.rua}, ${e.bairro}, ${e.cidade} ${e.uf}`);
export const linkMapa = (e: Endereco) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Batel Baterias ")}${local(e)}`;
export const mapaEmbutido = (e: Endereco) => `https://www.google.com/maps?q=${local(e)}&output=embed`;

/** Mensagens que abrem prontas no WhatsApp. */
export const MENSAGENS = {
  principal: "Olá! Conheci a Batel Baterias pelo site e gostaria de solicitar um orçamento.",
  produtos: "Olá! Tenho interesse em uma bateria para meu veículo. Gostaria de consultar valores e disponibilidade.",
  atendimento: "Olá! Gostaria de falar com um atendente da Batel Baterias.",
  estacionaria: "Olá! Procuro uma bateria estacionária ou para nobreak. Gostaria de consultar valores e disponibilidade.",
  produto: (nome: string) =>
    `Olá! Tenho interesse na bateria ${nome}. Gostaria de saber o preço e a disponibilidade.`,
  linha: (nome: string, veiculo: string) =>
    `Olá! Tenho interesse em uma bateria ${nome} para ${veiculo}. Gostaria de saber o preço e a disponibilidade.`,
  veiculo: (v: { tipo: string; modelo: string; ano: string; marca: string }) =>
    [
      "Olá! Preciso de uma bateria para o meu veículo.",
      `Tipo: ${v.tipo}`,
      `Veículo: ${v.modelo}`,
      v.ano && `Ano: ${v.ano}`,
      `Marca da bateria: ${v.marca || "sem preferência"}`,
      "Gostaria de saber o preço e a disponibilidade.",
    ].filter(Boolean).join("\n"),
};
