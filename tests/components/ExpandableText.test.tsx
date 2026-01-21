import { render, screen } from "@testing-library/react";
import ExpandableText from "../../src/components/ExpandableText";
import userEvent from "@testing-library/user-event";

describe("ExpandableText", () => {
  it("should show less than 255 characters when isExpanded = false ", () => {
    const textOver255 = "a".repeat(500);
    render(<ExpandableText text={textOver255} />);

    const text = screen.getByRole("article");
    const showMore = screen.getByRole("button");

    expect(text.textContent?.length).toBeLessThan(259);
    expect(showMore).toHaveTextContent(/show more/i);
  });

  it("should show the exact amount of text that was passed when Show More is clicked", async () => {
    const textOver255 = "a".repeat(500);
    render(<ExpandableText text={textOver255} />);

    const text = screen.getByRole("article");
    const showMore = screen.getByRole("button");
    const user = userEvent.setup();
    await user.click(showMore);

    expect(text.textContent?.length).toEqual(textOver255.length);
    expect(showMore).toHaveTextContent(/show less/i);
  });
});
