import { RequestSimulator } from "@/components/request-simulator";
import { SectionHeader } from "@/components/section-header";
import { TableCard } from "@/components/table-card";
import { TopSummaryBar } from "@/components/top-summary-bar";
import { WorkflowStrip } from "@/components/workflow-strip";
import { internalRequest, requestLifecycle } from "@/lib/data";
import { getApprovalPath } from "@/lib/utils";

export default function RequestFormPage() {
  const approvalPath = getApprovalPath(internalRequest);

  const fields = [
    ["part description", internalRequest.partDescription],
    ["quantity", String(internalRequest.quantity)],
    ["specs/tolerances", internalRequest.specs],
    ["required-by date", internalRequest.requiredBy],
    ["budget code", internalRequest.budgetCode],
    ["design document link", internalRequest.designDocumentLink],
    ["new vs reorder", internalRequest.requestType],
    ["subsystem", internalRequest.subsystem],
    ["requester", internalRequest.requester],
    ["technical owner", internalRequest.technicalOwner],
    ["estimated amount", `₹${internalRequest.estimatedAmount.toLocaleString("en-IN")}`],
    ["custom-machined yes/no", internalRequest.customMachined ? "Yes" : "No"],
    ["catalog component yes/no", internalRequest.catalogComponent ? "Yes" : "No"],
    ["single-source yes/no", internalRequest.singleSource ? "Yes" : "No"],
    ["justification", internalRequest.justification],
    ["required attachments", internalRequest.requiredAttachments.join(", ")],
  ];

  return (
    <div className="space-y-6">
      <TopSummaryBar page="Internal Request Form" />
      <SectionHeader
        eyebrow="Phase 1"
        title="Single-screen request intake with approval logic visible before any sourcing starts."
        description="This form captures the technical, budget, and sourcing signals needed to route a request without relying on email memory. Approval logic is visible and deterministic."
      />
      <WorkflowStrip title="Request lifecycle" steps={requestLifecycle} active={internalRequest.lifecycle} />
      <RequestSimulator />
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <TableCard title="Seed request record" description="Prototype form fields required for every new procurement request.">
          <div className="grid gap-4 md:grid-cols-2">
            {fields.map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
                <p className="mt-2 text-sm leading-6 text-slate-100">{value}</p>
              </div>
            ))}
          </div>
        </TableCard>
        <TableCard title="Approval path for current request" description="Applied to the seeded telescope adapter request.">
          <div className="space-y-3">
            {approvalPath.map((step) => (
              <div key={step} className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-100">
                {step}
              </div>
            ))}
          </div>
        </TableCard>
      </div>
    </div>
  );
}
