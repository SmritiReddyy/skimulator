import type { AnalysisResult, Severity } from "../types";

const SEVERITY_LABEL: Record<Severity, string> = { critical: "Critical", warning: "Warning", info: "Tip" };
const PROBLEM_LABEL: Record<string, string> = {
  "no-metric": "no numbers",
  "weak-opener": "weak opener",
  "too-long": "too long",
};

/** The full analysis as a Markdown report, for pasting into notes, an issue or a chat. */
export function toMarkdown(result: AnalysisResult, fileName?: string): string {
  const out: string[] = [];
  out.push(`# Skimulator report${fileName ? `: ${fileName}` : ""}`, "");
  out.push(`- **ATS compatibility:** ${result.score}/100`);
  if (result.keywords) out.push(`- **Keyword match:** ${result.keywords.score}/100`);
  out.push(
    `- **Pages:** ${result.page_count} · **Words:** ${result.word_count}`,
    `- **Sections:** ${result.sections.join(", ") || "none detected"}`,
    `- **Email:** ${result.contact.email ?? "not found"} · **Phone:** ${result.contact.phone ?? "not found"}`,
    "",
  );

  out.push("## Issues", "");
  if (result.issues.length === 0) out.push("No issues found.");
  for (const issue of result.issues) {
    out.push(`- **${SEVERITY_LABEL[issue.severity]}: ${issue.title}.** ${issue.detail}`);
  }
  out.push("");

  if (result.keywords) {
    out.push("## Keywords", "");
    out.push(`- **Found:** ${result.keywords.matched.join(", ") || "none"}`);
    out.push(`- **Missing:** ${result.keywords.missing.join(", ") || "none"}`, "");
  }

  const weak = result.bullets.filter((b) => b.problems.length > 0);
  if (weak.length > 0) {
    out.push("## Bullets to sharpen", "");
    for (const b of weak) {
      out.push(`- ${b.text} _(${b.problems.map((p) => PROBLEM_LABEL[p] ?? p).join(", ")})_`);
    }
    out.push("");
  }

  out.push("## Extracted text", "", "```text", result.extracted_text, "```", "");
  return out.join("\n");
}
