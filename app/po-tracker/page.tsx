import { SectionHeader } from "@/components/section-header";
import { StatusChip } from "@/components/status-chip";
import { TableCard } from "@/components/table-card";
import { TopSummaryBar } from "@/components/top-summary-bar";
import { WorkflowStrip } from "@/components/workflow-strip";
import { poLifecycle, purchaseOrders } from "@/lib/data";
import { formatCurrency, getPoAlerts } from "@/lib/utils";

const alertRules = [
  "PO not acknowledged within 2 business days of issue",
  "ship date is within 5 days and status is not Shipped",
  "delivery date missed",
  "budget overrun greater than 10%",
  "quote more than 30% above budget",
  "critical-path component delayed",
  "inspection rejected",
  "high-value optics shipment requires insurance",
  "customs clearance pending more than 3 business days",
];

export default function PoTrackerPage() {
  return (
    <div className="space-y-6">
      <TopSummaryBar page="PO Tracker" />
      <SectionHeader
        eyebrow="Phase 2"
        title="Five sample POs rendered against the exact purchase-order lifecycle."
        description="This tracker is the operating heartbeat of the system. Every record ties commercial state, schedule risk, approvals, and next actions into one view."
      />
      <WorkflowStrip title="PO lifecycle" steps={poLifecycle} />
      <TableCard title="Purchase order tracker" description="Exact sample POs required for the assessment.">
        <table className="min-w-full text-left text-sm">
          <thead className="text-slate-400">
            <tr>
              {[
                "PO number",
                "item name",
                "category",
                "requester",
                "technical owner",
                "vendor",
                "country",
                "amount INR",
                "budget code",
                "status",
                "priority",
                "expected ship date",
                "expected delivery date",
                "approval path",
                "risk flag",
                "inspection status",
                "next action",
              ].map((header) => (
                <th key={header} className="pb-3 pr-4">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {purchaseOrders.map((po) => (
              <tr key={po.poNumber} className="border-t border-white/10 align-top">
                <td className="py-3 pr-4 text-white">{po.poNumber}</td>
                <td className="py-3 pr-4 text-slate-200">{po.itemName}</td>
                <td className="py-3 pr-4 text-slate-200">{po.category}</td>
                <td className="py-3 pr-4 text-slate-200">{po.requester}</td>
                <td className="py-3 pr-4 text-slate-200">{po.technicalOwner}</td>
                <td className="py-3 pr-4 text-slate-200">{po.vendor}</td>
                <td className="py-3 pr-4 text-slate-200">{po.country}</td>
                <td className="py-3 pr-4 text-slate-200">{formatCurrency(po.amountInr)}</td>
                <td className="py-3 pr-4 text-slate-200">{po.budgetCode}</td>
                <td className="py-3 pr-4">
                  <StatusChip label={po.status} />
                </td>
                <td className="py-3 pr-4">
                  <StatusChip label={po.priority} />
                </td>
                <td className="py-3 pr-4 text-slate-200">{po.expectedShipDate}</td>
                <td className="py-3 pr-4 text-slate-200">{po.expectedDeliveryDate}</td>
                <td className="py-3 pr-4 text-slate-200">{po.approvalPath}</td>
                <td className="py-3 pr-4 text-slate-200">{po.riskFlag}</td>
                <td className="py-3 pr-4 text-slate-200">{po.inspectionStatus}</td>
                <td className="py-3 text-slate-200">{po.nextAction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <TableCard title="Alert trigger logic">
          <div className="space-y-3">
            {alertRules.map((rule) => (
              <div key={rule} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-100">
                {rule}
              </div>
            ))}
          </div>
        </TableCard>
        <TableCard title="Triggered alerts on current data">
          <div className="space-y-3">
            {purchaseOrders.map((po) => (
              <div key={po.poNumber} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-medium text-white">{po.poNumber}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {getPoAlerts(po).map((alert) => (
                    <StatusChip key={alert} label={alert} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TableCard>
      </div>
    </div>
  );
}
