import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ReservePage from "./page";

test("shows validation error when submitting empty form", () => {
  const prom = Promise.resolve({ id: "1" });

  render(<ReservePage params={prom} />);
  fireEvent.click(screen.getByText("Reserve"));
  expect(
    screen.getByText(/Name must be at least 2 characters/i)
  ).toBeInTheDocument();
});
