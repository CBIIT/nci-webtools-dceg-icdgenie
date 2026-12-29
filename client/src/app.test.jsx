import { render, screen } from "@testing-library/react";
import App from "./app";

test("renders the navigation links", () => {
  render(<App />);
  for (const title of ["Home", "Getting Started", "Search", "Batch Query", "Translate", "API Access", "About"]) {
    expect(screen.getAllByRole("link", { name: title }).length).toBeGreaterThan(0);
  }
});

test("renders the home page", () => {
  render(<App />);
  expect(screen.getByText(/ICD Genie is a translator between textual descriptions/i)).toBeInTheDocument();
});

test("home page has a search box", () => {
  render(<App />);
  expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
});
