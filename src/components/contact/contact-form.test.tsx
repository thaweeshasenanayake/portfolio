import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { sendMessage } from "@/actions/send-message";
import { ContactForm } from "./contact-form";

vi.mock("@/actions/send-message", () => ({ sendMessage: vi.fn() }));

async function fillAndSend() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Your name"), "Dana Lee");
  await user.type(screen.getByLabelText("Your email"), "dana@example.com");
  await user.type(screen.getByLabelText("Message"), "Hello & hi");
  await user.click(screen.getByRole("button", { name: "Send message" }));
}

describe("ContactForm", () => {
  beforeEach(() => {
    vi.mocked(sendMessage).mockReset();
    render(<ContactForm />);
  });

  it("explains what is missing and sends nothing", async () => {
    await userEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByText("Enter your name.")).toBeVisible();
    expect(screen.getByLabelText("Your email")).toHaveAccessibleDescription(
      "Enter a valid email address.",
    );
    expect(sendMessage).not.toHaveBeenCalled();
  });

  it("thanks the visitor and clears the form", async () => {
    vi.mocked(sendMessage).mockResolvedValue("sent");
    await fillAndSend();

    expect(await screen.findByText(/Thank you/)).toBeVisible();
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("keeps the message and offers email when sending fails", async () => {
    vi.mocked(sendMessage).mockRejectedValue(new Error("offline"));
    await fillAndSend();

    const link = await screen.findByRole("link", { name: "Open in my email app" });
    expect(link).toHaveAttribute("href", expect.stringContaining("body=Hello%20%26%20hi"));
    expect(screen.getByLabelText("Message")).toHaveValue("Hello & hi");
  });
});
