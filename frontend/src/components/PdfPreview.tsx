import * as pdfjs from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { useEffect, useRef } from "react";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

const WIDTH = 600; // render width in CSS pixels; pages scale down to fit their container

/** Renders every page of a PDF file to a stack of canvases. */
export default function PdfPreview({ file }: { file: File }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const el = container.current;
    if (!el) return;

    (async () => {
      const doc = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
      el.replaceChildren();
      for (let n = 1; n <= doc.numPages && !cancelled; n++) {
        const page = await doc.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const ratio = window.devicePixelRatio || 1;
        const viewport = page.getViewport({ scale: (WIDTH / base.width) * ratio });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.className = "mb-3 w-full rounded-lg border border-slate-200 bg-white shadow-sm";
        el.appendChild(canvas);
        await page.render({ canvasContext: canvas.getContext("2d")!, viewport }).promise;
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [file]);

  return <div ref={container} />;
}
