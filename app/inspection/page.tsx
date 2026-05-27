import { ChecklistCard } from "@/components/checklist-card";
import { EmailDraftCard } from "@/components/email-draft-card";
import { SectionHeader } from "@/components/section-header";
import { TableCard } from "@/components/table-card";
import { TopSummaryBar } from "@/components/top-summary-bar";
import { customInspectionChecklist, ncrCase, opticalInspectionChecklist } from "@/lib/data";

const rejectionEmail = {
  title: "Rejection email draft",
  subject: "NCR and shipment hold | Telescope mount adapter | PO-002",
  body: `Hello [Vendor Name],

We completed incoming inspection for the telescope mounting adapter lot against the PO, drawing, datasheet, and inspection record. The lot cannot be accepted as received.

Observed issues:
- Dimension A specified 25.00 +/- 0.02 mm, measured 25.11 mm
- Hole center distance specified 40.00 +/- 0.03 mm, measured 39.91 mm
- Surface finish specified Ra 1.6 um, received visibly rough / supplier report missing

Please review and confirm the proposed resolution path:
- remake
- rework with engineering approval
- replacement shipment
- refund/credit note
- corrective action report

Until disposition is agreed, this lot remains on hold.

Regards,
[Your Name]`,
};

export default function InspectionPage() {
  return (
    <div className="space-y-6">
      <TopSummaryBar page="Incoming Inspection" />
      <SectionHeader
        eyebrow="Phase 2"
        title="Inspection control for machined and precision optical parts."
        description="Acceptance is always against the PO, drawing, datasheet, or inspection report. The prototype does not invent tolerances; it makes the source documents and rejection flow explicit."
      />
      <div className="grid gap-6 xl:grid-cols-2">
        <ChecklistCard title="Incoming inspection checklist for custom-machined parts" items={customInspectionChecklist} />
        <ChecklistCard
          title="Additional inspection requirements for precision optical components"
          items={opticalInspectionChecklist}
          note="Acceptance is against the PO, drawing, datasheet, or inspection report only. No acceptance tolerances are invented in this prototype."
        />
      </div>
      <TableCard title="Rejection / NCR workflow" description={ncrCase.issueSummary}>
        <div className="grid gap-4 md:grid-cols-5">
          {["Inspection fail recorded", "Engineering review", "Vendor notified", "Disposition selected", "Corrective action closed"].map((step, index) => (
            <div key={step} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Step {index + 1}</p>
              <p className="mt-2 text-sm text-slate-100">{step}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {ncrCase.resolutionOptions.map((option) => (
            <span key={option} className="rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-semibold text-red-100">
              {option}
            </span>
          ))}
        </div>
      </TableCard>
      <EmailDraftCard title={rejectionEmail.title} subject={rejectionEmail.subject} body={rejectionEmail.body} />
    </div>
  );
}
