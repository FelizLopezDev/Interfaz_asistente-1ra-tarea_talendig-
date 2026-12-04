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
      className={`flex w-full items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
        isActive
          ? "border-amber-500/70 bg-blue-950 text-white shadow-sm"
          : "border-transparent text-slate-700 hover:border-slate-200 hover:bg-slate-50 hover:text-blue-950"
      }`}
    >
      <span className="min-w-0 flex-1 truncate font-medium">
        {conversation.title}
      </span>
      <span
        className={`shrink-0 text-[11px] ${
          isActive ? "text-amber-300" : "text-slate-400"
        }`}
      >
        {conversation.updatedAt}
      </span>
    </button>
  );
}

export default SidebarItem;
