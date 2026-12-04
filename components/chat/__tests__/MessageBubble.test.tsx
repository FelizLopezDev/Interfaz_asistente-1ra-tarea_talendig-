import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import type { Message } from "@/types/chat";
import { MessageBubble } from "@/components/chat/MessageBubble";

describe("MessageBubble", () => {
  it("renders user message aligned to the right", () => {
    const message: Message = {
      id: "m-1",
      role: "user",
      timestamp: "10:15",
      content: "¿Qué es el Código de Hammurabi?",
    };

    const { container } = render(<MessageBubble message={message} />);

    expect(container.firstChild).toHaveClass("justify-end");
    expect(screen.getByText("Usuario")).toBeInTheDocument();
    expect(
      screen.getByText("¿Qué es el Código de Hammurabi?")
    ).toBeInTheDocument();
    expect(screen.getByText("10:15")).toBeInTheDocument();
  });

  it("renders Laws tutor Ai message aligned to the left", () => {
    const message: Message = {
      id: "m-2",
      role: "assistant",
      timestamp: "10:16",
      content: "Es uno de los códigos legales más antiguos.",
    };

    const { container } = render(<MessageBubble message={message} />);

    expect(container.firstChild).toHaveClass("justify-start");
    expect(screen.getByText("Laws tutor Ai")).toBeInTheDocument();
    expect(
      screen.getByText("Es uno de los códigos legales más antiguos.")
    ).toBeInTheDocument();
    expect(screen.getByText("10:16")).toBeInTheDocument();
  });

  it("renders loading state when isLoading is true", () => {
    const message: Message = {
      id: "m-3",
      role: "assistant",
      timestamp: "10:17",
      content: "Cargando su respuesta...",
      isLoading: true,
    };

    const { container } = render(<MessageBubble message={message} />);

    expect(container.firstChild).toHaveClass("justify-start");
    expect(screen.getByText("Laws tutor Ai")).toBeInTheDocument();
    expect(screen.getByText("Cargando su respuesta...")).toBeInTheDocument();
  });
});
