export function ArchitectureStack({ title, steps }: { title: string; steps: string[] }) {
  return (
    <section className="panel rounded-2xl p-5">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <div className="mt-4 grid gap-3">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-sm font-semibold text-cyan-200">
              {index + 1}
            </div>
            <div className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100">{step}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
