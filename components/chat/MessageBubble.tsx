import type { Message } from "@/types/chat";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <article
        className={`max-w-[80%] rounded-lg border p-4 ${
          isUser
            ? "border-zinc-700 bg-zinc-900"
            : "border-zinc-800 bg-zinc-950"
        }`}
      >
        <div className="mb-2 flex items-center justify-between gap-4">
          <span
            className={`text-xs font-medium tracking-wide ${
              isUser ? "text-zinc-300" : "text-white"
            }`}
          >
            {isUser ? "Usuario" : "Tutor Ai"}
          </span>
          <span className="text-xs text-zinc-500">{message.timestamp}</span>
        </div>

        {message.isLoading ? (
          <div className="flex items-center gap-2 text-sm text-zinc-300">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 animate-ping rounded-full bg-white"
            />
            <span className="animate-pulse">Cargando su respuesta...</span>
          </div>
        ) : (
          <div className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-100">
            {message.content}
          </div>
        )}
      </article>
    </div>
  );
}

export default MessageBubble;
