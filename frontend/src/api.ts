import type { AnalysisResult } from "./types";

// Empty in development (Vite proxies /api) and in Docker (nginx does). Set VITE_API_URL when
// the frontend and API are deployed to different hosts.
export const API_BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

export async function analyzeResume(file: File, jobDescription: string): Promise<AnalysisResult> {
  const form = new FormData();
  form.append("file", file);
  form.append("job_description", jobDescription);

  const res = await fetch(`${API_BASE}/api/analyze`, { method: "POST", body: form });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.detail ?? `Request failed (${res.status})`);
  }
  return res.json();
}
