import { ChecklistCard } from "@/components/checklist-card";
import { SectionHeader } from "@/components/section-header";
import { TableCard } from "@/components/table-card";
import { TopSummaryBar } from "@/components/top-summary-bar";
import { machiningChecklist } from "@/lib/data";

export default function MachiningChecklistPage() {
  return (
    <div className="space-y-6">
      <TopSummaryBar page="Custom Machining Checklist" />
      <SectionHeader
        eyebrow="Phase 1"
        title="Pre-vendor drawing gate for machined parts."
        description="Custom machining has a mandatory drawing-approval path regardless of amount. This page ensures the request package is vendor-ready before RFQ release."
      />
      <ChecklistCard title="Custom-machined part pre-vendor drawing checklist" items={machiningChecklist} />
      <TableCard title="Why this gate exists" description="Drawing errors are much cheaper to catch before RFQ than after cutting metal.">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">Blocks RFQs until revision, tolerances, datums, and interfaces are explicit.</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">Reduces vendor ambiguity on material, finish, inspection dimensions, and thread callouts.</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">Feeds directly into the RFQ package, PO attachments, and incoming inspection checklist.</div>
        </div>
      </TableCard>
    </div>
  );
}
