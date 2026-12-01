"use client";

import type { Conversation } from "@/types/chat";

interface SidebarItemProps {
  conversation: Conversation;
  isActive: boolean;
  onSelect: (id: string) => void;
}

export function SidebarItem({
  conversation,
  isActive,
  onSelect,
}: SidebarItemProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(conversation.id)}
      aria-current={isActive ? "page" : undefined}
      className={`flex w-full items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
        isActive
          ? "border-zinc-700 bg-zinc-900 text-white"
          : "border-transparent text-zinc-400 hover:border-zinc-800 hover:bg-zinc-900/50 hover:text-zinc-200"
      }`}
    >
      <span className="min-w-0 flex-1 truncate">{conversation.title}</span>
      <span className="shrink-0 text-[11px] text-zinc-500">
        {conversation.updatedAt}
      </span>
    </button>
  );
}

export default SidebarItem;
