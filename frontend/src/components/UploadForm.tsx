import { useRef, useState, type DragEvent, type FormEvent } from "react";

interface Props {
  loading: boolean;
  onSubmit: (file: File, jobDescription: string) => void;
}

export default function UploadForm({ loading, onSubmit }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) setFile(dropped);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (file) onSubmit(file, jd);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div
        role="button"
        tabIndex={0}
        onClick={() => input.current?.click()}
        aria-label={file ? `Selected file: ${file.name}. Choose a different file` : "Choose a resume file"}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            input.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition ${
          dragging
            ? "border-accent bg-indigo-50 dark:bg-indigo-950/40"
            : "border-slate-300 bg-white hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-500"
        }`}
      >
        <input
          ref={input}
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="hidden"
          tabIndex={-1}
          aria-hidden
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        {file ? (
          <p className="font-medium">{file.name}</p>
        ) : (
          <>
            <p className="font-medium">Drop your resume here</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              PDF or Word (.docx), up to 5 MB. Or click to browse.
            </p>
          </>
        )}
      </div>

      <div>
        <label htmlFor="jd" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Job description <span className="font-normal text-slate-500 dark:text-slate-400">(optional)</span>
        </label>
        <textarea
          id="jd"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          rows={8}
          placeholder="Paste the job posting to see which keywords you're missing."
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 dark:border-slate-700 dark:bg-slate-900"
        />
      </div>

      <button
        type="submit"
        disabled={!file || loading}
        className="w-full rounded-xl bg-accent px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Analyzing..." : "Analyze resume"}
      </button>
    </form>
  );
}
