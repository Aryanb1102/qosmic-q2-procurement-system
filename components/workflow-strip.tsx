import { StatusChip } from "@/components/status-chip";

export function WorkflowStrip({
  title,
  steps,
  active,
}: {
  title: string;
  steps: readonly string[];
  active?: string;
}) {
  return (
    <section className="panel rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {active ? <StatusChip label={active} /> : null}
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {steps.map((step, index) => {
          const isActive = step === active;
          return (
            <div
              key={step}
              className={`rounded-2xl border px-4 py-3 ${isActive ? "border-cyan-400/40 bg-cyan-400/10" : "border-white/10 bg-white/5"}`}
            >
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Step {index + 1}</p>
              <p className="mt-2 font-medium text-slate-100">{step}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
