"use server";

import type { Message, SendMessageState } from "@/types/chat";

const PLACEHOLDER_KEY = "tu_api_key_aqui";

function formatTimestamp(): string {
  return new Date().toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

async function fetchTutorReply(userMessage: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  const baseUrl = (
    process.env.AI_BASE_URL?.trim() || "https://api.openai.com/v1"
  ).replace(/\/+$/, "");
  const model = process.env.AI_MODEL?.trim() || "gpt-4o-mini";

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: "system",
          content:
            "Eres Laws tutor Ai, un tutor académico claro y conciso especializado en Historia del Derecho. Responde siempre en español.",
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`Error del proveedor de IA (${response.status}).`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = data.choices?.[0]?.message?.content?.trim();

  if (!content) {
    throw new Error("La API no devolvió contenido.");
  }

  return content;
}

export async function sendMessageAction(
  _prevState: SendMessageState,
  formData: FormData
): Promise<SendMessageState> {
  const rawMessage = formData.get("message");
  const trimmed = typeof rawMessage === "string" ? rawMessage.trim() : "";

  if (trimmed.length === 0) {
    return {
      status: "error",
      error: "El mensaje no puede estar vacío.",
    };
  }

  if (trimmed.length > 1000) {
    return {
      status: "error",
      error: "El mensaje no puede superar los 1000 caracteres.",
    };
  }

  const timestamp = formatTimestamp();
  const newMessage: Message = {
    id: crypto.randomUUID(),
    role: "user",
    content: trimmed,
    timestamp,
  };

  const apiKey = process.env.OPENAI_API_KEY?.trim();
  const hasRealKey = Boolean(apiKey && apiKey !== PLACEHOLDER_KEY);

  if (!hasRealKey) {
    const reply: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: "Cargando su respuesta...",
      timestamp,
      isLoading: true,
    };

    return {
      status: "success",
      newMessage,
      reply,
    };
  }

  try {
    const aiContent = await fetchTutorReply(trimmed);
    const reply: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: aiContent,
      timestamp: formatTimestamp(),
      isLoading: false,
    };

    return {
      status: "success",
      newMessage,
      reply,
    };
  } catch (err) {
    return {
      status: "error",
      error:
        err instanceof Error
          ? err.message
          : "No se pudo obtener respuesta de Laws tutor Ai.",
    };
  }
}
