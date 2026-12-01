import { afterEach, describe, expect, it, vi } from "vitest";
import { sendMessageAction } from "@/actions/chat";

const prevState = { status: "idle" } as const;

describe("sendMessageAction", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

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

  it("returns loading reply when OPENAI_API_KEY is placeholder or missing", async () => {
    vi.stubEnv("OPENAI_API_KEY", "tu_api_key_aqui");
    const formData = new FormData();
    formData.append("message", "Hola");
    const result = await sendMessageAction(prevState, formData);
    expect(result.status).toBe("success");
    expect(result.newMessage?.role).toBe("user");
    expect(result.reply?.role).toBe("assistant");
    expect(result.reply?.isLoading).toBe(true);
    expect(result.reply?.content).toBe("Cargando su respuesta...");
  });

  it("returns AI reply when OPENAI_API_KEY is configured", async () => {
    vi.stubEnv("OPENAI_API_KEY", "sk-test-123");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          choices: [{ message: { content: "Respuesta real del tutor" } }],
        }),
      })
    );

    const formData = new FormData();
    formData.append("message", "¿Qué es el Código de Hammurabi?");
    const result = await sendMessageAction(prevState, formData);

    expect(result.status).toBe("success");
    expect(result.newMessage?.role).toBe("user");
    expect(result.reply?.role).toBe("assistant");
    expect(result.reply?.isLoading).toBe(false);
    expect(result.reply?.content).toBe("Respuesta real del tutor");
  });
});
