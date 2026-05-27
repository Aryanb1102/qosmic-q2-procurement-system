const toneClasses: Record<string, string> = {
  Ready: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  Accepted: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  Delivered: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  Preferred: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
  Trial: "border-violet-400/30 bg-violet-400/10 text-violet-200",
  Backup: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  Attention: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  Blocked: "border-red-400/30 bg-red-400/10 text-red-200",
  Critical: "border-red-400/30 bg-red-400/10 text-red-200",
  High: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  Medium: "border-blue-400/30 bg-blue-400/10 text-blue-200",
  Issued: "border-blue-400/30 bg-blue-400/10 text-blue-200",
  Acknowledged: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
  "In Production": "border-violet-400/30 bg-violet-400/10 text-violet-200",
  Shipped: "border-sky-400/30 bg-sky-400/10 text-sky-200",
  "In Transit": "border-sky-400/30 bg-sky-400/10 text-sky-200",
  DeliveredDefault: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
};

export function StatusChip({ label }: { label: string }) {
  const style = toneClasses[label] ?? "border-white/10 bg-white/5 text-slate-200";
  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${style}`}>{label}</span>;
}
