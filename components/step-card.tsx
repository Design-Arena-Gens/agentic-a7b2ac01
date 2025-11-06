type StepCardProps = {
  step: number;
  title: string;
  summary: string;
  details: string[];
};

export function StepCard({ step, title, summary, details }: StepCardProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 shadow-lg shadow-slate-900/40 ring-1 ring-white/5 transition hover:border-accent/60 hover:shadow-sky-500/20">
      <div className="flex items-center gap-3 text-accent">
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/60 text-sm font-semibold">
          {step}
        </span>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <p className="mt-4 text-sm text-slate-300">{summary}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-400">
        {details.map((detail) => (
          <li key={detail} className="flex items-start gap-2">
            <span className="mt-1 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
