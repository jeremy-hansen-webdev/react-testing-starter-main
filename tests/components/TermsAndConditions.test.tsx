import userEvent from "@testing-library/user-event";
import TermsAndConditions from "../../src/components/TermsAndConditions";
import { render, screen } from "@testing-library/react";

describe("TermsAndConditions", () => {
  const renderComponent = () => {
    render(<TermsAndConditions />);
    return {
      heading: screen.getByRole("heading"),
      checkbox: screen.getByRole("checkbox"),
      button: screen.getByRole("button", { name: /submit/i }),
    };
  };
  it("should render with correct text and initial state", () => {
    const { heading, checkbox, button } = renderComponent();
    expect(heading).toHaveTextContent(/terms/i);

    expect(checkbox).not.toBeChecked();
    expect(button).toHaveTextContent(/submit/i);
    expect(button).toBeDisabled();
  });

  it("should enable the button when the checkbox is checked", async () => {
    const {button, checkbox} = renderComponent()
    // Act
    const user = userEvent.setup();
    await user.click(checkbox);
    // Assert
    expect(button).toBeEnabled();
  });
});
