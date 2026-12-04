import type { AnalysisResult } from "../types";
import ScoreRing from "./ScoreRing";

export default function Summary({ result }: { result: AnalysisResult }) {
  return (
    <section className="flex flex-wrap items-center justify-around gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <ScoreRing score={result.score} label="ATS compatibility" />
      {result.keywords && <ScoreRing score={result.keywords.score} label="Keyword match" />}
      <dl className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
        <dt className="text-slate-500">Pages</dt>
        <dd className="font-medium">{result.page_count}</dd>
        <dt className="text-slate-500">Words</dt>
        <dd className="font-medium">{result.word_count}</dd>
        <dt className="text-slate-500">Sections</dt>
        <dd className="font-medium capitalize">{result.sections.join(", ") || "none"}</dd>
        <dt className="text-slate-500">Email</dt>
        <dd className="font-medium">{result.contact.email ?? "not found"}</dd>
        <dt className="text-slate-500">Fonts</dt>
        <dd className="font-medium">{result.fonts.join(", ") || "none detected"}</dd>
      </dl>
    </section>
  );
}
