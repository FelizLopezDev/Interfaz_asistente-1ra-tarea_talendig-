"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Menu, Plus, Send } from "lucide-react";
import type { Conversation, SendMessageState } from "@/types/chat";
import { sendMessageAction } from "@/actions/chat";
import { MessageBubble } from "@/components/chat/MessageBubble";
import { SidebarItem } from "@/components/chat/SidebarItem";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface ChatShellProps {
  initialConversations: Conversation[];
}

const INITIAL_ACTION_STATE: SendMessageState = {
  status: "idle",
};

export function ChatShell({ initialConversations }: ChatShellProps) {
  const [conversations, setConversations] =
    useState<Conversation[]>(initialConversations);
  const [activeId, setActiveId] = useState<string>("");
  const [draft, setDraft] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [actionState, formAction, isPending] = useActionState(
    sendMessageAction,
    INITIAL_ACTION_STATE
  );

  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;

  const lastProcessedIdRef = useRef<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const activeConversation = conversations.find((c) => c.id === activeId);

  useEffect(() => {
    if (
      actionState.status === "success" &&
      actionState.newMessage &&
      actionState.newMessage.id !== lastProcessedIdRef.current
    ) {
      const { newMessage, reply } = actionState;
      lastProcessedIdRef.current = newMessage.id;

      const appended = reply ? [newMessage, reply] : [newMessage];
      const latestTime = reply ? reply.timestamp : newMessage.timestamp;

      if (!activeIdRef.current) {
        const newId = `conv-${Date.now()}`;
        const created: Conversation = {
          id: newId,
          title: newMessage.content.slice(0, 40),
          updatedAt: latestTime,
          messages: appended,
        };
        setConversations((prev) => [created, ...prev]);
        setActiveId(newId);
      } else {
        setConversations((prev) =>
          prev.map((conv) => {
            if (conv.id !== activeIdRef.current) return conv;
            return {
              ...conv,
              updatedAt: latestTime,
              messages: [...conv.messages, ...appended],
            };
          })
        );
      }

      setDraft("");
    }
  }, [actionState]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages.length]);

  function handleSelectConversation(id: string) {
    setActiveId(id);
    setMobileOpen(false);
  }

  function handleNewChat() {
    setActiveId("");
    setDraft("");
    setMobileOpen(false);
    inputRef.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-black">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
        <span className="text-sm font-semibold tracking-tight text-white">
          Tutor Ai
        </span>
        <button
          type="button"
          onClick={handleNewChat}
          aria-label="Nuevo chat"
          className="inline-flex items-center gap-1 rounded border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Nuevo</span>
        </button>
      </div>

      <nav
        aria-label="Historial de conversaciones"
        className="flex-1 space-y-1 overflow-y-auto p-2"
      >
        {conversations.map((conv) => (
          <SidebarItem
            key={conv.id}
            conversation={conv}
            isActive={conv.id === activeId}
            onSelect={handleSelectConversation}
          />
        ))}
      </nav>
    </div>
  );

  return (
    <div className="flex h-dvh overflow-hidden bg-black text-zinc-100">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-zinc-800 bg-black md:flex">
        {sidebarContent}
      </aside>

      <main className="flex min-w-0 flex-1 flex-col bg-black">
        <header className="flex shrink-0 items-center justify-between border-b border-zinc-800 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Abrir historial de chats"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white md:hidden"
                >
                  <Menu className="h-4 w-4" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 bg-black p-0">
                <SheetHeader className="sr-only">
                  <SheetTitle>Historial de conversaciones</SheetTitle>
                </SheetHeader>
                {sidebarContent}
              </SheetContent>
            </Sheet>

            <div className="min-w-0">
              <h1 className="truncate text-sm font-medium text-white">
                {activeConversation?.title ?? "Tutor Ai"}
              </h1>
              <p className="text-xs text-zinc-500">
                {activeConversation
                  ? `${activeConversation.messages.length} mensajes`
                  : "Nueva conversación"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNewChat}
            aria-label="Iniciar nuevo chat"
            className="inline-flex items-center gap-1.5 rounded border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white md:hidden"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Nuevo chat</span>
          </button>
        </header>

        <section
          aria-label="Mensajes de la conversación"
          className="flex-1 min-h-0 overflow-y-auto px-4 py-6"
        >
          <div className="mx-auto flex max-w-3xl flex-col gap-4">
            {activeConversation &&
              activeConversation.messages.length > 0 &&
              activeConversation.messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}
            <div ref={messagesEndRef} />
          </div>
        </section>

        <footer className="shrink-0 border-t border-zinc-800 bg-black px-4 py-3">
          <div className="mx-auto max-w-3xl">
            <form action={formAction} className="space-y-2">
              <div className="flex items-end gap-2 rounded-lg border border-zinc-800 bg-zinc-950 p-2 focus-within:border-zinc-600">
                <textarea
                  ref={inputRef}
                  name="message"
                  rows={2}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Escribe tu mensaje..."
                  aria-label="Mensaje para Tutor Ai"
                  disabled={isPending}
                  className="max-h-40 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isPending}
                  aria-label="Enviar mensaje"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md bg-white px-3 text-xs font-medium text-black transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Enviar</span>
                </button>
              </div>

              {actionState.status === "error" && actionState.error && (
                <p role="alert" className="text-xs text-zinc-400">
                  {actionState.error}
                </p>
              )}
            </form>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default ChatShell;
