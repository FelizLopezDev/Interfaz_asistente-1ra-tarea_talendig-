import type { Conversation } from "@/types/chat";

export const mockConversations: Conversation[] = [
  {
    id: "conv-1",
    title: "Ley de las XII Tablas (Derecho Romano)",
    updatedAt: "10:05",
    messages: [
      {
        id: "c1-m1",
        role: "user",
        content: "¿Qué importancia tuvo la Ley de las XII Tablas en Roma?",
        timestamp: "10:00",
      },
      {
        id: "c1-m2",
        role: "assistant",
        content:
          "Fue la primera codificación escrita del derecho romano (siglo V a. C.), logrando que las normas fueran públicas y aplicables por igual a patricios y plebeyos.",
        timestamp: "10:05",
      },
    ],
  },
  {
    id: "conv-2",
    title: "Código de Hammurabi",
    updatedAt: "10:15",
    messages: [
      {
        id: "c2-m1",
        role: "user",
        content: "¿Qué caracteriza al Código de Hammurabi?",
        timestamp: "10:10",
      },
      {
        id: "c2-m2",
        role: "assistant",
        content:
          "Promulgado en Babilonia hacia el 1750 a. C., es uno de los conjuntos de leyes escritas más antiguos de la historia, conocido por sistematizar penas proporcionales bajo la ley del talión.",
        timestamp: "10:15",
      },
    ],
  },
  {
    id: "conv-3",
    title: "Carta Magna de 1215",
    updatedAt: "10:25",
    messages: [
      {
        id: "c3-m1",
        role: "user",
        content: "¿Por qué es relevante la Carta Magna de 1215?",
        timestamp: "10:20",
      },
      {
        id: "c3-m2",
        role: "assistant",
        content:
          "Limitó por primera vez el poder absoluto del monarca inglés frente a la ley y sentó las bases históricas del debido proceso y los derechos constitucionales.",
        timestamp: "10:25",
      },
    ],
  },
  {
    id: "conv-4",
    title: "Código Napoleónico de 1804",
    updatedAt: "10:45",
    messages: [
      {
        id: "c4-m1",
        role: "user",
        content: "¿Qué es el Código Napoleónico de 1804?",
        timestamp: "10:30",
      },
      {
        id: "c4-m2",
        role: "assistant",
        content:
          "Es el Código Civil francés promulgado en 1804, que unificó el derecho privado en Francia y sirvió de modelo para la codificación moderna en Europa y América Latina.",
        timestamp: "10:35",
      },
      {
        id: "c4-m3",
        role: "user",
        content: "¿Cuáles fueron sus principios principales?",
        timestamp: "10:40",
      },
      {
        id: "c4-m4",
        role: "assistant",
        content:
          "Consagró la igualdad ante la ley, la libertad contractual, la propiedad privada y la secularización del derecho civil.",
        timestamp: "10:45",
      },
    ],
  },
];
