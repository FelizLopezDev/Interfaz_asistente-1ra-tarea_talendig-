"use server";

import type { Message, SendMessageState } from "@/types/chat";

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

  const timestamp = new Date().toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const newMessage: Message = {
    id: crypto.randomUUID(),
    role: "user",
    content: trimmed,
    timestamp,
  };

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
