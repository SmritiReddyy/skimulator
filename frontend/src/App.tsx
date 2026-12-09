import Results from "./components/Results";
import UploadForm from "./components/UploadForm";
import { useAnalysis } from "./hooks/useAnalysis";

export default function App() {
  const { result, file, error, loading, analyze } = useAnalysis();

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-10">
      <header className="mb-6 sm:mb-10">
        <h1 className="text-3xl font-bold tracking-tight">
          Skim<span className="text-accent">ulator</span>
        </h1>
        <p className="mt-2 text-slate-600 print:hidden">
          See your resume the way an applicant tracking system does, so it doesn't get filtered out before a
          recruiter ever reads it.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[380px_1fr] print:block">
        <aside className="print:hidden">
          <UploadForm loading={loading} onSubmit={analyze} />
          {error && <p className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        </aside>

        <main className="min-w-0 space-y-6">
          {result ? (
            // Keyed by result so the section tab resets for each new upload.
            <Results key={result.extracted_text} result={result} file={file} />
          ) : (
            <div className="flex h-full min-h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300 text-slate-400">
              Results will appear here
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
