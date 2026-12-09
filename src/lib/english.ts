import type { EnglishScene } from "./types";

// Situações e frases para treinar. O exemplo aparece antes da primeira tentativa.
export const SCENES: (EnglishScene & { example: { said: string; better: string; tip: string } })[] = [
  {
    id: "rv",
    label: "Motorhome",
    prompts: [
      "Diga que você fez a reserva mês passado e veio retirar hoje.",
      "Pergunte onde fica o ponto de despejo de água.",
      "Pergunte se o motorhome tem gerador e como liga.",
      "Diga que a luz do painel acendeu ontem à noite.",
    ],
    example: {
      said: "I make the reservation last month and I come to pick up today.",
      better: "I made a reservation last month, and I’m here to pick it up today.",
      tip: "Ação que já terminou pede passado simples: made, não make.",
    },
  },
  {
    id: "food",
    label: "Restaurante",
    prompts: [
      "Pergunte se o prato tem algo apimentado.",
      "Peça uma mesa para sete pessoas.",
      "Diga que vocês vão dividir a conta em duas partes.",
    ],
    example: { said: "This food have pepper?", better: "Is this dish spicy?", tip: "Pergunta com “to be”: o verbo vem antes, “Is this…”." },
  },
  {
    id: "hotel",
    label: "Hotel",
    prompts: [
      "Diga que o ar-condicionado do quarto não está funcionando.",
      "Pergunte até que horas é o café da manhã.",
      "Peça para guardar as malas depois do check-out.",
    ],
    example: {
      said: "The air conditioning no work.",
      better: "The air conditioning in my room isn’t working.",
      tip: "Algo acontecendo agora: present continuous, “isn’t working”.",
    },
  },
  {
    id: "airport",
    label: "Aeroporto",
    prompts: [
      "Diga que você já despachou a mala.",
      "Pergunte qual é o portão do voo para Miami.",
      "Diga ao agente da imigração que vai ficar dez dias de férias.",
    ],
    example: { said: "I already dispatch my bag.", better: "I’ve already checked my bag.", tip: "“Already” combina com present perfect; despachar mala é “check”." },
  },
  {
    id: "road",
    label: "Estrada",
    prompts: [
      "Pergunte se a bomba aceita cartão estrangeiro.",
      "Pergunte se a estrada para o parque está aberta hoje.",
      "Diga ao guarda-parque que vocês têm reserva no camping.",
    ],
    example: { said: "The pump accept foreign card?", better: "Does this pump take foreign cards?", tip: "Pergunta no presente com verbo comum pede “do/does”." },
  },
];
