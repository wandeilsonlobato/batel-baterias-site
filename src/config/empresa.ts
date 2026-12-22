/**
 * Todas as informações comerciais da Batel ficam aqui.
 * Para mudar telefone, horário, endereço ou textos de WhatsApp, edite só este arquivo.
 */
export const WHATSAPP_NUMBER = "5511998073326";

export const EMPRESA = {
  nome: "Batel Baterias",
  descricao:
    "Loja especializada em baterias automotivas em Vila Perus, São Paulo. Baterias para carro, moto, utilitário e veículos pesados.",
  whatsappTexto: "(11) 99807-3326",
  telefone: "551139188657", // fixo que aparece no site atual
  telefoneTexto: "(11) 3918-8657",
  email: "contato@bateriasbatel.com.br",
  instagram: "batelbaterias", // deixe "" para esconder
  endereco: {
    rua: "Rua Mogeiro, 407",
    bairro: "Vila Perus",
    cidade: "São Paulo",
    uf: "SP",
    cep: "05206-240",
  },
  // Horário publicado no site atual da Batel. Deixe a lista vazia para esconder.
  horario: [
    { dias: "Segunda a sexta", horas: "8h às 18h" },
    { dias: "Sábado", horas: "8h às 16h" },
  ],
  avaliacoesGoogle: 79,
  links: {
    mapa: "https://www.google.com/maps/search/?api=1&query=Batel+Baterias+Rua+Mogeiro+407+Vila+Perus+Sao+Paulo",
    mapaEmbed: "https://www.google.com/maps?q=Rua+Mogeiro+407+Vila+Perus+Sao+Paulo+SP&output=embed",
    avaliacoes: "https://www.google.com/search?q=batel+baterias+sao+paulo",
  },
  site: "https://bateriasbatel.com.br",
} as const;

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
