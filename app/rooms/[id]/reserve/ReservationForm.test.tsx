import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ReservePage from "./page";

test("shows validation error when submitting empty form", () => {
  render(<ReservePage params={{ id: "1" }} />);
  fireEvent.click(screen.getByText("Reserve"));
  expect(
    screen.getByText(/Name must be at least 2 characters/i)
  ).toBeInTheDocument();
});
