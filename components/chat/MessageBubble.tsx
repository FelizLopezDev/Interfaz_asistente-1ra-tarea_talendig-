import type { Message } from "@/types/chat";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <article
        className={`max-w-[80%] rounded-lg border p-4 shadow-xs ${
          isUser
            ? "border-blue-900 bg-blue-950 text-white"
            : "border-slate-200 border-l-2 border-l-amber-500 bg-white text-slate-900"
        }`}
      >
        <div className="mb-2 flex items-center justify-between gap-4">
          <span
            className={`text-xs font-semibold tracking-wide ${
              isUser ? "text-amber-300" : "text-blue-950"
            }`}
          >
            {isUser ? "Usuario" : "Laws tutor Ai"}
          </span>
          <span
            className={`text-xs ${
              isUser ? "text-blue-200" : "text-slate-400"
            }`}
          >
            {message.timestamp}
          </span>
        </div>

        {message.isLoading ? (
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 animate-ping rounded-full bg-amber-500"
            />
            <span className="animate-pulse">Cargando su respuesta...</span>
          </div>
        ) : (
          <div
            className={`whitespace-pre-wrap text-sm leading-relaxed ${
              isUser ? "text-white" : "text-slate-800"
            }`}
          >
            {message.content}
          </div>
        )}
      </article>
    </div>
  );
}

export default MessageBubble;
