import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Sign in button", () => {
  render(<App />);
  const buttonElement = screen.getByText(/sign in/i);
  expect(buttonElement).toBeInTheDocument();
});
