import { SectionHeader } from "@/components/section-header";
import { TableCard } from "@/components/table-card";
import { TopSummaryBar } from "@/components/top-summary-bar";

const catalogSteps = [
  "Catalog part identified",
  "part number and datasheet verified",
  "approved vendor/catalog source",
  "budget threshold check",
  "PO issued",
];

const exceptions = [
  "No full RFQ required unless amount is above approval threshold.",
  "No full RFQ required unless single-source risk exists.",
  "No full RFQ required unless the technical owner flags uncertainty.",
];

export default function CatalogPathPage() {
  return (
    <div className="space-y-6">
      <TopSummaryBar page="Fast-Track Catalog Path" />
      <SectionHeader
        eyebrow="Phase 1"
        title="A faster lane for known catalog components."
        description="Low-risk catalog items should not wait behind a full sourcing cycle unless budget, single-source, or technical uncertainty requires extra control."
      />
      <TableCard title="Catalog workflow">
        <div className="grid gap-3 md:grid-cols-5">
          {catalogSteps.map((step, index) => (
            <div key={step} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Step {index + 1}</p>
              <p className="mt-2 text-sm text-slate-100">{step}</p>
            </div>
          ))}
        </div>
      </TableCard>
      <TableCard title="Exception logic">
        <div className="space-y-3">
          {exceptions.map((item) => (
            <div key={item} className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-100">
              {item}
            </div>
          ))}
        </div>
      </TableCard>
    </div>
  );
}
