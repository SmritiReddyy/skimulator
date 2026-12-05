import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ScoreRing from "./ScoreRing";

describe("ScoreRing", () => {
  it.each([
    [95, "text-emerald-500"],
    [70, "text-amber-500"],
    [30, "text-rose-500"],
  ])("colours a score of %i with %s", (score, colour) => {
    const { container } = render(<ScoreRing score={score} label="ATS compatibility" />);
    expect(screen.getByText(String(score))).toBeInTheDocument();
    expect(screen.getByText("ATS compatibility")).toBeInTheDocument();
    expect(container.querySelectorAll("circle")[1]).toHaveClass(colour);
  });

  it("fills the ring in proportion to the score", () => {
    const { container } = render(<ScoreRing score={50} label="x" size={120} />);
    const ring = container.querySelectorAll("circle")[1];
    const c = Number(ring.getAttribute("stroke-dasharray"));
    expect(Number(ring.getAttribute("stroke-dashoffset"))).toBeCloseTo(c / 2);
  });
});
