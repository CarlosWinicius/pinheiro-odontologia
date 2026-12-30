// Textos e dados do site. Para mudar um tratamento, uma cidade ou um link, edite aqui.

export const LINK_AGENDAR = "https://bit.ly/atendimentomeiryanne";
export const INSTAGRAM = "https://www.instagram.com/drameiryannepinheiro/";
export const CRO = "CRO-PE 13043";
export const CHAT_URL =
  "https://n8n.atendai.tech/webhook/d06e5a01-d307-4142-8f53-c8e03a1ad071/chat";

// O servidor do chat está com erro de certificado (SSL) desde, pelo menos, 30/12/2026.
// Quando ele voltar a responder, troque para true e o botão reaparece no rodapé.
export const MOSTRAR_CHAT = false;

// Em agosto de 2026 o TRF1 anulou a Resolução CFO 198/2019, que reconhecia a
// harmonização orofacial como especialidade, e ainda há recursos em andamento.
// Para tirar a harmonização do site inteiro, troque para false.
export const MOSTRAR_HARMONIZACAO = true;

export const CIDADES = ["Arcoverde", "Caruaru", "Camaragibe"];

type Tratamento = { nome: string; explicacao: string };

export const DENTES: { situacao: string; tratamentos: Tratamento[] }[] = [
  {
    situacao: "Quero saber como estão meus dentes",
    tratamentos: [
      {
        nome: "Avaliação",
        explicacao: "A consulta em que a boca é examinada e o tratamento é planejado.",
      },
    ],
  },
  {
    situacao: "Tenho um dente quebrado, com cárie ou escurecido",
    tratamentos: [
      {
        nome: "Restauração",
        explicacao: "Refaz a parte do dente perdida por cárie ou fratura.",
      },
      {
        nome: "Coroa",
        explicacao: "Cobre o dente inteiro quando uma restauração não dá conta.",
      },
      {
        nome: "Clareamento",
        explicacao:
          "Clareia os dentes naturais. Restaurações e coroas continuam da mesma cor.",
      },
    ],
  },
  {
    situacao: "Perdi um ou mais dentes",
    tratamentos: [
      {
        nome: "Prótese parcial provisória",
        explicacao: "Removível, para usar enquanto a prótese definitiva não chega.",
      },
      {
        nome: "Prótese parcial com grampos (PPR)",
        explicacao: "Removível, com estrutura de metal que se apoia nos dentes que ficaram.",
      },
      {
        nome: "Prótese total",
        explicacao: "A dentadura, superior ou inferior, para quem perdeu todos os dentes da arcada.",
      },
    ],
  },
  {
    situacao: "Meu siso está incomodando",
    tratamentos: [
      {
        nome: "Extração do siso",
        explicacao: "A retirada do dente, quando a avaliação mostra que ela é indicada.",
      },
    ],
  },
];

export const HARMONIZACAO = [
  "Toxina botulínica em três regiões",
  "Preenchimento labial",
  "Preenchimento facial com ácido hialurônico",
  "Bioestimulador de colágeno no rosto todo",
  "Fios de PDO lisos",
  "Microagulhamento",
  "Peeling químico facial",
];
