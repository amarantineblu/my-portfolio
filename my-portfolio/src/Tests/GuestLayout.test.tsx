import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import GuestLayout from "../Layouts/GuestLayout";

vi.mock("../utils/logVisitor", () => ({ logVisitor: vi.fn() }));

const savedValues = new Map<string, string>();

beforeEach(() => {
  savedValues.clear();
  Object.defineProperty(window, "localStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => savedValues.get(key) ?? null,
      setItem: (key: string, value: string) => savedValues.set(key, value),
      clear: () => savedValues.clear(),
    },
  });
});

afterEach(() => {
  localStorage.clear();
  document.body.className = "";
});

function renderGuestLayout() {
  return render(
    <MemoryRouter>
      <Routes>
        <Route element={<GuestLayout />}>
          <Route index element={<p>Portfolio content</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe("GuestLayout theme toggle", () => {
  test("toggles dark mode and restores the saved preference", () => {
    const { unmount } = renderGuestLayout();
    const toggle = screen.getByRole("button", { name: "Switch to dark mode" });

    fireEvent.click(toggle);

    expect(document.body).toHaveClass("dark-mode");
    expect(localStorage.getItem("portfolio-theme")).toBe("dark");
    expect(
      screen.getByRole("button", { name: "Switch to light mode" }),
    ).toHaveAttribute("aria-pressed", "true");

    unmount();
    renderGuestLayout();

    expect(document.body).toHaveClass("dark-mode");
    expect(
      screen.getByRole("button", { name: "Switch to light mode" }),
    ).toHaveAttribute("aria-pressed", "true");
  });
});
