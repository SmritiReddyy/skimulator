import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import KeywordPanel from "./KeywordPanel";

const keywords = {
  matched: ["python", "collaboration"],
  missing: ["kubernetes", "terraform", "ownership"],
  skills: ["python", "kubernetes", "terraform"],
  score: 40,
};

describe("KeywordPanel", () => {
  it("groups skills separately from other terms with hit counts", () => {
    render(<KeywordPanel keywords={keywords} />);
    expect(screen.getByRole("heading", { name: /skills/i })).toHaveTextContent("1/3 found");
    expect(screen.getByRole("heading", { name: /other terms/i })).toHaveTextContent("1/2 found");
  });

  it("lists missing skills before matched ones", () => {
    render(<KeywordPanel keywords={keywords} />);
    const chips = screen.getAllByTitle(/your resume/i).map((c) => c.textContent);
    expect(chips.slice(0, 3)).toEqual(["kubernetes", "terraform", "python"]);
    expect(screen.getByText("kubernetes")).toHaveAttribute("title", "Missing from your resume");
    expect(screen.getByText("python")).toHaveAttribute("title", "Found in your resume");
  });

  it("hides a group with no terms", () => {
    render(<KeywordPanel keywords={{ ...keywords, skills: [] }} />);
    expect(screen.queryByRole("heading", { name: /^skills/i })).toBeNull();
  });
});
