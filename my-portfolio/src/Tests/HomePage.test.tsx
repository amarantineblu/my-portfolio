import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { test, expect } from "vitest";
import Home from "../Pages/Home";

test('adds and removes body class', () => {
  const { unmount } = render(<Home />)
  expect(document.body.classList.contains('home')).toBe(true)
  unmount()
  expect(document.body.classList.contains('home')).toBe(false)
});

test("renders the updated professional introduction", async () => {
  render(<Home />);
  const textElement = await screen.findByText(/Marcus Lebanon Elioma/i);
  expect(textElement).toBeInTheDocument();
});
