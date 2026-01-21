import { render, screen } from "@testing-library/react";
import ProductImageGallery from "../../src/components/ProductImageGallery";

describe("ProductImageGallery", () => {
  it("should render no images if array is empty", () => {
    const urls: string[] = [];
    render(<ProductImageGallery imageUrls={urls} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
  it("should render images if array has images", () => {
    const urls: string[] = ["image1", "image2"];
    render(<ProductImageGallery imageUrls={urls} />);

    const images = screen.getAllByRole("img");

    expect(images).toHaveLength(urls.length);

    images.forEach((img, index) => {
      expect(img).toHaveAttribute("src", urls[index]);
    });
  });
});
