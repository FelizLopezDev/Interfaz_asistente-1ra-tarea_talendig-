import { mockConversations } from "@/data/mock-chats";
import { ChatShell } from "@/components/chat/ChatShell";

export default function HomePage() {
  return <ChatShell initialConversations={mockConversations} />;
}
