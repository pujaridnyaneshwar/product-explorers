import { render, screen } from "@testing-library/react";
import ProductCard from "@/components/ProductCard";

const product = {
  id: 1,
  title: "Test Product",
  price: 100,
  category: "test",
  image: "/test.png",
  description: "desc",
};

test("renders product title", () => {
  render(<ProductCard product={product} />);
  expect(screen.getByText("Test Product")).toBeInTheDocument();
});
