import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { Issue } from "../types";
import IssueList from "./IssueList";

const issue = (id: string, severity: Issue["severity"], section: string | null = null): Issue => ({
  id,
  severity,
  title: `${id} title`,
  detail: `${id} detail`,
  section,
});

describe("IssueList", () => {
  it("shows a success message when there are no issues", () => {
    render(<IssueList issues={[]} />);
    expect(screen.getByText(/no issues found/i)).toBeInTheDocument();
  });

  it("orders issues from critical to info", () => {
    render(<IssueList issues={[issue("tip", "info"), issue("bad", "critical"), issue("meh", "warning")]} />);
    const titles = screen.getAllByRole("heading").map((h) => h.textContent);
    expect(titles).toEqual(["bad title", "meh title", "tip title"]);
  });

  it("links to a section only when that section exists", async () => {
    const onJump = vi.fn();
    render(
      <IssueList
        issues={[issue("few-metrics", "info", "experience"), issue("no-phone", "info", "contact")]}
        sections={["experience"]}
        onJump={onJump}
      />,
    );
    const items = screen.getAllByRole("listitem");
    expect(within(items[1]).queryByRole("button")).toBeNull();

    await userEvent.click(within(items[0]).getByRole("button", { name: /view experience section/i }));
    expect(onJump).toHaveBeenCalledWith("experience");
  });
});
