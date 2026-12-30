// Dados usados pelas versões do site. Fontes: Instagram, Linktree e Google Maps da Dra. Meiryanne.
// Os caracteres invisíveis impedem que o registro quebre em duas linhas.
export const CRO = "CRO\u2060-\u2060PE\u00a013043";
export const INSTAGRAM = "https://www.instagram.com/drameiryannepinheiro/";
export const MAPA = "https://maps.app.goo.gl/oGxPcmbcxyXbgFyLA";
export const TELEFONE = "(87) 99188-0698";

export function whatsapp(cidade?: string) {
  const texto = cidade
    ? `Olá! Quero agendar uma avaliação em ${cidade}.`
    : "Olá! Quero agendar uma avaliação.";
  return `https://wa.me/5587991880698?text=${encodeURIComponent(texto)}`;
}

export const CIDADES: { nome: string; endereco?: string }[] = [
  { nome: "Arcoverde", endereco: "Av. Cel. Antônio Japiassú, 669, Centro" },
  { nome: "Caruaru" },
  { nome: "Camaragibe" },
];

export type Item = { nome: string; explicacao: string };

export const ROSTO: Item[] = [
  { nome: "Toxina botulínica", explicacao: "Relaxa músculos da expressão. É aplicada em três regiões do rosto." },
  { nome: "Preenchimento labial", explicacao: "Ácido hialurônico nos lábios, para contorno ou volume." },
  { nome: "Preenchimento facial", explicacao: "Ácido hialurônico em pontos do rosto definidos na avaliação." },
  { nome: "Bioestimulador de colágeno", explicacao: "Estimula a pele a produzir colágeno. O efeito aparece aos poucos." },
  { nome: "Fios de PDO", explicacao: "Fios lisos absorvíveis, colocados sob a pele." },
  { nome: "Microagulhamento", explicacao: "Microperfurações que estimulam a renovação da pele." },
  { nome: "Peeling químico", explicacao: "Ácidos que renovam a camada superficial da pele." },
];

export const SORRISO: Item[] = [
  { nome: "Avaliação", explicacao: "A boca é examinada e o tratamento é planejado." },
  { nome: "Clareamento", explicacao: "Clareia os dentes naturais. Restaurações e coroas não mudam de cor." },
  { nome: "Restauração", explicacao: "Refaz a parte do dente perdida por cárie ou fratura." },
  { nome: "Coroa", explicacao: "Cobre o dente inteiro quando a restauração não basta." },
  { nome: "Prótese parcial", explicacao: "Removível, provisória ou com grampos, para quem perdeu alguns dentes." },
  { nome: "Prótese total", explicacao: "Superior ou inferior, para quem perdeu todos os dentes da arcada." },
  { nome: "Extração do siso", explicacao: "A retirada do dente, quando há indicação." },
];
