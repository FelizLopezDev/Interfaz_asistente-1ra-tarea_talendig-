/**
 * Roles permitidos para los mensajes del chat.
 */
export type MessageRole = "user" | "assistant";

/**
 * Representa un mensaje individual en una conversación.
 */
export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  isLoading?: boolean;
}

/**
 * Representa una conversación completa con Tutor Ai.
 */
export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  messages: Message[];
}

/**
 * Estado retornado por la Server Action sendMessageAction.
 */
export interface SendMessageState {
  status: "idle" | "success" | "error";
  error?: string;
  newMessage?: Message;
  reply?: Message;
}
