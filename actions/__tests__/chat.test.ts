import { describe, it, expect } from "vitest";
import { sendMessageAction } from "@/actions/chat";

const prevState = { status: "idle" } as const;

describe("sendMessageAction", () => {
  it("returns status: 'error' for an empty string in FormData", async () => {
    const formData = new FormData();
    formData.append("message", "");
    const result = await sendMessageAction(prevState, formData);
    expect(result.status).toBe("error");
  });

  it("returns status: 'error' for only spaces in FormData", async () => {
    const formData = new FormData();
    formData.append("message", "   ");
    const result = await sendMessageAction(prevState, formData);
    expect(result.status).toBe("error");
  });

  it("returns status: 'error' for a text of 1001 characters in FormData", async () => {
    const formData = new FormData();
    formData.append("message", "a".repeat(1001));
    const result = await sendMessageAction(prevState, formData);
    expect(result.status).toBe("error");
  });

  it("returns status: 'success' with loading reply for the first valid message", async () => {
    const formData = new FormData();
    formData.append("message", "Hola");
    const result = await sendMessageAction(prevState, formData);
    expect(result.status).toBe("success");
    expect(result.newMessage?.role).toBe("user");
    expect(result.newMessage?.content).toBe("Hola");
    expect(result.reply?.role).toBe("assistant");
    expect(result.reply?.isLoading).toBe(true);
    expect(result.reply?.content).toBe("Cargando su respuesta...");
  });
});
