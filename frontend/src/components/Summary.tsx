import type { AnalysisResult } from "../types";
import ScoreRing from "./ScoreRing";

export default function Summary({ result }: { result: AnalysisResult }) {
  return (
    <section className="flex flex-wrap items-center justify-around gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm print:break-inside-avoid print:shadow-none dark:border-slate-800 dark:bg-slate-900">
      <ScoreRing score={result.score} label="ATS compatibility" />
      {result.keywords && <ScoreRing score={result.keywords.score} label="Keyword match" />}
      <dl className="grid w-full grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm sm:w-auto">
        <dt className="text-slate-500 dark:text-slate-400">Pages</dt>
        <dd className="font-medium">{result.page_count}</dd>
        <dt className="text-slate-500 dark:text-slate-400">Words</dt>
        <dd className="font-medium">{result.word_count}</dd>
        <dt className="text-slate-500 dark:text-slate-400">Sections</dt>
        <dd className="font-medium capitalize">{result.sections.join(", ") || "none"}</dd>
        <dt className="text-slate-500 dark:text-slate-400">Email</dt>
        <dd className="font-medium break-all">{result.contact.email ?? "not found"}</dd>
        <dt className="text-slate-500 dark:text-slate-400">Fonts</dt>
        <dd className="font-medium">{result.fonts.join(", ") || "none detected"}</dd>
      </dl>
    </section>
  );
}
