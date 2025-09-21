import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import RoomsPage from "./page";

// Mock fetch
global.fetch = vi.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve([{ id: 1, name: "Room A", capacity: 5 }]),
  })
) as any;

test("renders room list", async () => {
  render(await RoomsPage());
  expect(screen.getByText("Room A")).toBeInTheDocument();
});
