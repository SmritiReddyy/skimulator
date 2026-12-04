import type { ReactNode } from "react";

interface Props {
  title: string;
  id?: string;
  children: ReactNode;
}

export default function Card({ title, id, children }: Props) {
  return (
    <section id={id} className="scroll-mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">{title}</h3>
      {children}
    </section>
  );
}
