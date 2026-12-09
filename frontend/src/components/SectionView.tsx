import type { SectionBlock } from "../types";

interface Props {
  blocks: SectionBlock[];
  active: string;
  onSelect: (name: string) => void;
}

export default function SectionView({ blocks, active, onSelect }: Props) {
  if (blocks.length === 0) {
    return <p className="text-sm text-slate-500 dark:text-slate-400">No section headings were detected.</p>;
  }
  const current = blocks.find((b) => b.name === active) ?? blocks[0];

  return (
    <div>
      <div role="tablist" aria-label="Resume sections" className="mb-4 flex flex-wrap gap-1.5 print:hidden">
        {blocks.map((b, i) => {
          const selected = b === current;
          return (
            <button
              key={`${b.name}-${i}`}
              role="tab"
              id={`section-tab-${i}`}
              aria-controls="section-panel"
              aria-selected={selected}
              onClick={() => onSelect(b.name)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition ${
                selected
                  ? "bg-accent text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
              }`}
            >
              {b.name}
              <span
                className={`ml-1.5 text-xs ${selected ? "text-indigo-200" : "text-slate-500 dark:text-slate-400"}`}
              >
                {b.lines.length}
              </span>
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id="section-panel"
        aria-labelledby={`section-tab-${blocks.indexOf(current)}`}
        tabIndex={0}
        className="max-h-80 overflow-auto rounded-xl bg-slate-50 p-4 text-sm leading-relaxed print:hidden dark:bg-slate-800/60"
      >
        {current.lines.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400 italic">This heading has no text under it.</p>
        ) : (
          current.lines.map((line, i) => <p key={i}>{line}</p>)
        )}
      </div>
      {/* Printed reports list every section instead of one tab. */}
      <div className="hidden space-y-3 text-sm print:block">
        {blocks.map((b, i) => (
          <div key={`${b.name}-${i}`} className="break-inside-avoid">
            <h4 className="font-semibold capitalize">{b.name}</h4>
            {b.lines.map((line, j) => (
              <p key={j}>{line}</p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
