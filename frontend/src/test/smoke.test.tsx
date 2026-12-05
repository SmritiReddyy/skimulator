import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App";

describe("App", () => {
  it("shows the upload form and an empty results panel", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Skimulator");
    expect(screen.getByRole("button", { name: /analyze resume/i })).toBeDisabled();
    expect(screen.getByText(/results will appear here/i)).toBeInTheDocument();
  });
});
