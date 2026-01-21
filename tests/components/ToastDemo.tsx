import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toaster } from "react-hot-toast";
import ToastDemo from "../../src/components/ToastDemo";

describe("ToastDemo", () => {
  it("should not have success in document when not clicked", async () => {
    render(
      <>
        <ToastDemo />
        <Toaster />
      </>,
    );

    expect(screen.queryByText(/success/i)).not.toBeInTheDocument();

    // Click
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /show toast/i }));

    // After click: should exist
    expect(await screen.findByText(/success/i)).toBeInTheDocument();
  });
});
