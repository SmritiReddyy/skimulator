import * as pdfjs from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { useEffect, useRef, useState } from "react";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

const WIDTH = 600; // render width in CSS pixels; pages scale down to fit their container

type Status = "loading" | "ready" | "error";

/** Renders every page of a PDF file to a stack of canvases. */
export default function PdfPreview({ file }: { file: File }) {
  const container = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let cancelled = false;
    const el = container.current;
    if (!el) return;
    setStatus("loading");
    el.replaceChildren();

    let loading: pdfjs.PDFDocumentLoadingTask | null = null;

    (async () => {
      try {
        loading = pdfjs.getDocument({ data: await file.arrayBuffer() });
        const doc = await loading.promise;
        for (let n = 1; n <= doc.numPages && !cancelled; n++) {
          const page = await doc.getPage(n);
          const base = page.getViewport({ scale: 1 });
          const ratio = window.devicePixelRatio || 1;
          const viewport = page.getViewport({ scale: (WIDTH / base.width) * ratio });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.setAttribute("aria-label", `Page ${n} of ${doc.numPages}`);
          canvas.className =
            "mb-3 w-full rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900";
          el.appendChild(canvas);
          await page.render({ canvasContext: canvas.getContext("2d")!, viewport }).promise;
          if (n === 1 && !cancelled) setStatus("ready"); // show the first page as soon as it's drawn
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();

    return () => {
      cancelled = true;
      loading?.destroy();
    };
  }, [file]);

  return (
    <div>
      {status === "loading" && (
        <div
          className="flex h-48 items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400"
          role="status"
        >
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-accent dark:border-slate-700" />
          Rendering preview...
        </div>
      )}
      {status === "error" && (
        <p
          className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
          role="alert"
        >
          Couldn't render a preview of this PDF. The analysis above is unaffected.
        </p>
      )}
      <div ref={container} className={status === "ready" ? "" : "hidden"} />
    </div>
  );
}
