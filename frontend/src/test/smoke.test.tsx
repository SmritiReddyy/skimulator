import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import App from "../App";
import Results from "../components/Results";
import { makeResult } from "./fixtures";

describe("App", () => {
  it("shows the upload form and an empty results panel", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Skimulator");
    expect(screen.getByRole("button", { name: /analyze resume/i })).toBeDisabled();
    expect(screen.getByText(/results will appear here/i)).toBeInTheDocument();
  });
});

describe("Results", () => {
  it("renders every card and switches section tabs", async () => {
    render(<Results result={makeResult()} file={null} />);
    expect(screen.getByRole("heading", { name: "Issues" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /contact/i })).toHaveAttribute("aria-selected", "true");

    await userEvent.click(screen.getByRole("tab", { name: /experience/i }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Built REST APIs serving 2M requests");
  });
});
