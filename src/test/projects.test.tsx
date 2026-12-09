import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { Route } from "../routes/projects";

vi.mock("../components/academy", () => ({
  PageIntro: () => null,
  JoinCTA: () => null,
}));

it("opens the selected project preview and keeps its YouTube link available", () => {
  const Projects = Route.options.component!;
  render(<Projects />);

  expect(screen.queryByTitle("Smart Dustbin")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Play Smart Dustbin" }));

  const player = screen.getByTitle("Smart Dustbin");
  expect(player).toHaveAttribute(
    "src",
    "https://www.youtube.com/embed/Gxx6YKxes1M?autoplay=1&playsinline=1",
  );
  expect(player).toHaveAttribute("referrerpolicy", "strict-origin-when-cross-origin");
  expect(screen.getByRole("link", { name: "Watch Smart Dustbin on YouTube" })).toHaveAttribute(
    "href",
    "https://www.youtube.com/watch?v=Gxx6YKxes1M",
  );
});
