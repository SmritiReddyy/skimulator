import type { AnalysisResult } from "../types";

export function makeResult(overrides: Partial<AnalysisResult> = {}): AnalysisResult {
  return {
    score: 92,
    page_count: 1,
    word_count: 340,
    contact: { email: "jane@example.com", phone: "555-123-4567", linkedin: null },
    sections: ["experience", "education", "skills"],
    section_blocks: [
      { name: "contact", lines: ["Jane Doe", "jane@example.com"] },
      { name: "experience", lines: ["Built REST APIs serving 2M requests"] },
    ],
    fonts: ["Helvetica"],
    issues: [],
    keywords: null,
    bullets: [],
    extracted_text: "Jane Doe",
    lines: [],
    ...overrides,
  };
}
