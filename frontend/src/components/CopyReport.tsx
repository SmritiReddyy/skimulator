import { useState } from "react";
import { toMarkdown } from "../lib/report";
import type { AnalysisResult } from "../types";

export default function CopyReport({ result, fileName }: { result: AnalysisResult; fileName?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(toMarkdown(result, fileName));
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
    >
      {state === "copied" ? "Copied!" : state === "failed" ? "Copy failed" : "Copy as Markdown"}
    </button>
  );
}
