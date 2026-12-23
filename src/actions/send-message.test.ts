// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sendMessage } from "./send-message";

const send = vi.hoisted(() => vi.fn());

vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

const message = {
  name: "Dana\nLee",
  email: "dana@example.com",
  message: "Hello",
  website: "",
};

describe("sendMessage", () => {
  beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("CONTACT_TO", "inbox@example.com");
    vi.spyOn(console, "error").mockImplementation(() => {});
    send.mockReset().mockResolvedValue({ data: { id: "1" }, error: null });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("sends the message with the visitor as the reply address", async () => {
    await expect(sendMessage(message)).resolves.toBe("sent");
    expect(send).toHaveBeenCalledExactlyOnceWith({
      from: "Portfolio <onboarding@resend.dev>",
      to: "inbox@example.com",
      replyTo: "dana@example.com",
      subject: "Portfolio message from Dana Lee",
      text: "Hello\n\nDana Lee\ndana@example.com",
    });
  });

  it("rejects an invalid email address", async () => {
    await expect(sendMessage({ ...message, email: "dana" })).resolves.toBe("invalid");
    expect(send).not.toHaveBeenCalled();
  });

  it("drops messages from bots without telling them", async () => {
    await expect(sendMessage({ ...message, website: "spam.example" })).resolves.toBe("sent");
    expect(send).not.toHaveBeenCalled();
  });

  it("reports that sending is unavailable without an API key", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    await expect(sendMessage(message)).resolves.toBe("unavailable");
  });

  it("reports a failure when Resend refuses or can't be reached", async () => {
    send.mockResolvedValueOnce({ data: null, error: { name: "validation_error" } });
    await expect(sendMessage(message)).resolves.toBe("failed");

    send.mockRejectedValueOnce(new Error("network"));
    await expect(sendMessage(message)).resolves.toBe("failed");
  });
});
