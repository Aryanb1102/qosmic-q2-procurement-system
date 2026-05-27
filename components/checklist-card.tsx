import { InspectionChecklistItem } from "@/lib/types";
import { StatusChip } from "@/components/status-chip";

export function ChecklistCard({
  title,
  items,
  note,
}: {
  title: string;
  items: InspectionChecklistItem[];
  note?: string;
}) {
  return (
    <section className="panel rounded-2xl p-5">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {note ? <p className="mt-2 text-sm text-slate-300">{note}</p> : null}
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-slate-100">{item.label}</p>
            <StatusChip label={item.status} />
          </div>
        ))}
      </div>
    </section>
  );
}
