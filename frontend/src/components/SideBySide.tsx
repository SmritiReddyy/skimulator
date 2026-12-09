import { lazy, Suspense, useRef, type UIEvent } from "react";
import type { AnalysisResult } from "../types";
import ExtractedText from "./ExtractedText";

// pdf.js is large, so it only loads once there is a PDF to show.
const PdfPreview = lazy(() => import("./PdfPreview"));

interface Props {
  file: File;
  result: AnalysisResult;
}

/** The original PDF next to the text an ATS extracts, scrolling together. */
export default function SideBySide({ file, result }: Props) {
  const left = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);
  const syncing = useRef(false);

  // Scroll the other pane to the same relative position. The flag stops the echo event
  // from the programmatic scroll bouncing back.
  function sync(e: UIEvent<HTMLDivElement>) {
    if (syncing.current) {
      syncing.current = false;
      return;
    }
    const from = e.currentTarget;
    const to = from === left.current ? right.current : left.current;
    if (!to) return;
    const ratio = from.scrollTop / Math.max(1, from.scrollHeight - from.clientHeight);
    syncing.current = true;
    to.scrollTop = ratio * (to.scrollHeight - to.clientHeight);
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 print:block">
      <div className="print:hidden">
        <h4 className="mb-2 text-sm font-semibold text-slate-500 dark:text-slate-400">Your file</h4>
        <div
          ref={left}
          tabIndex={0}
          aria-label="Preview of your file"
          onScroll={sync}
          className="h-72 overflow-auto rounded-xl bg-slate-100 p-3 md:h-[32rem] dark:bg-slate-800"
        >
          <Suspense
            fallback={<p className="p-4 text-sm text-slate-500 dark:text-slate-400">Loading preview...</p>}
          >
            <PdfPreview file={file} />
          </Suspense>
        </div>
      </div>
      <div>
        <h4 className="mb-2 text-sm font-semibold text-slate-500 dark:text-slate-400">What the ATS reads</h4>
        <div
          ref={right}
          onScroll={sync}
          className="h-72 overflow-auto md:h-[32rem] print:h-auto print:overflow-visible"
        >
          <ExtractedText lines={result.lines} fallback={result.extracted_text} boxClassName="min-h-full" />
        </div>
      </div>
    </div>
  );
}
