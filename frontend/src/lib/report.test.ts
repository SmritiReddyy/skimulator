import { describe, expect, it } from "vitest";
import { makeResult } from "../test/fixtures";
import { toMarkdown } from "./report";

describe("toMarkdown", () => {
  it("includes scores, issues, keywords, weak bullets and the extracted text", () => {
    const md = toMarkdown(
      makeResult({
        issues: [
          { id: "tables", severity: "warning", title: "Tables", detail: "Avoid them.", section: null },
        ],
        keywords: { matched: ["python"], missing: ["go"], skills: ["python", "go"], score: 50 },
        bullets: [
          { text: "Responsible for the API", problems: ["weak-opener", "no-metric"] },
          { text: "Cut latency 40%", problems: [] },
        ],
      }),
      "cv.pdf",
    );
    expect(md).toContain("# Skimulator report: cv.pdf");
    expect(md).toContain("**ATS compatibility:** 92/100");
    expect(md).toContain("**Keyword match:** 50/100");
    expect(md).toContain("- **Warning: Tables.** Avoid them.");
    expect(md).toContain("**Missing:** go");
    expect(md).toContain("- Responsible for the API _(weak opener, no numbers)_");
    expect(md).not.toContain("Cut latency");
    expect(md).toContain("```text\nJane Doe\n```");
  });

  it("says so when there are no issues", () => {
    expect(toMarkdown(makeResult())).toContain("No issues found.");
  });
});
