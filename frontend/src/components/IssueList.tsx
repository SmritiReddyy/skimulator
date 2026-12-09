import type { Issue, Severity } from "../types";

const STYLES: Record<Severity, { badge: string; label: string }> = {
  critical: { badge: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300", label: "Critical" },
  warning: {
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    label: "Warning",
  },
  info: { badge: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300", label: "Tip" },
};

const ORDER: Severity[] = ["critical", "warning", "info"];

interface Props {
  issues: Issue[];
  /** Sections that exist in the resume; issues pointing elsewhere get no link. */
  sections?: string[];
  onJump?: (section: string) => void;
}

export default function IssueList({ issues, sections = [], onJump }: Props) {
  if (issues.length === 0) {
    return (
      <p className="rounded-xl bg-emerald-50 p-4 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
        No issues found. This resume should parse cleanly.
      </p>
    );
  }

  const sorted = [...issues].sort((a, b) => ORDER.indexOf(a.severity) - ORDER.indexOf(b.severity));

  return (
    <ul className="space-y-3">
      {sorted.map((issue) => (
        <li
          key={issue.id}
          className="rounded-xl border border-slate-200 bg-white p-4 print:break-inside-avoid dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-2">
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-semibold ${STYLES[issue.severity].badge}`}
            >
              {STYLES[issue.severity].label}
            </span>
            <h4 className="font-semibold">{issue.title}</h4>
          </div>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{issue.detail}</p>
          {onJump && issue.section && sections.includes(issue.section) && (
            <button
              type="button"
              onClick={() => onJump(issue.section!)}
              className="mt-2 text-sm font-medium text-accent hover:underline dark:text-indigo-400 print:hidden"
            >
              View {issue.section} section →
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
