import { useState } from "react";
import { analyzeResume } from "../api";
import type { AnalysisResult } from "../types";

/** Upload state for one analysis: the result, the file it came from, and any error. */
export function useAnalysis() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function analyze(next: File, jobDescription: string) {
    setLoading(true);
    setError(null);
    try {
      setResult(await analyzeResume(next, jobDescription));
      setFile(next);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return { result, file, error, loading, analyze };
}
