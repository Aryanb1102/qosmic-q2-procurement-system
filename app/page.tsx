import Link from "next/link";
import { KpiCard } from "@/components/kpi-card";
import { SectionHeader } from "@/components/section-header";
import { StatusChip } from "@/components/status-chip";
import { TableCard } from "@/components/table-card";
import { TopSummaryBar } from "@/components/top-summary-bar";
import { purchaseOrders, recommendedOpsStack, rfqQuotes, shipments, vendorScorecards, vendors } from "@/lib/data";
import { getBestQuote, getDashboardMetrics, getPoAlerts, getVendorScore } from "@/lib/utils";

const quickLinks = [
  { href: "/request-form", label: "Request intake" },
  { href: "/rfq-selection", label: "RFQ board" },
  { href: "/po-tracker", label: "PO tracker" },
  { href: "/shipments", label: "Shipments" },
  { href: "/inspection", label: "Inspection" },
  { href: "/scorecard", label: "Scorecards" },
];

export default function HomePage() {
  const metrics = getDashboardMetrics();
  const bestQuote = getBestQuote(rfqQuotes);
  const vendorMix = vendors.reduce<Record<string, number>>((acc, vendor) => {
    acc[vendor.countryRegion] = (acc[vendor.countryRegion] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <TopSummaryBar page="Dashboard" />
      <SectionHeader
        eyebrow="Operations Overview"
        title="Procurement visibility for a hardware company running on email and founder memory."
        description="This prototype shows the end-to-end vendor procurement system QOSMIC can run today at zero prototype cost, while pointing to the practical sub-$200/month operating stack for a single non-developer owner."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Active purchase orders" value={String(metrics.activeOrders)} detail="15-25 active POs/month is the target operating envelope; the seed data shows 5 representative records." />
        <KpiCard label="Critical-path items" value={String(metrics.criticalOrders)} detail="Components linked to optical ground-station integration or demo milestones." />
        <KpiCard label="Open alerts" value={String(metrics.overdueAlerts)} detail="Logic includes acknowledgement misses, ship risk, budget overrun, customs delay, and inspection rejection." />
        <KpiCard label="Recommended quote" value={bestQuote.vendor} detail="RFQ recommendation is derived from weighted scoring visible in the RFQ page." />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <TableCard title="Control-room quick links" description="Jump into the main procurement workflows.">
          <div className="grid gap-3 md:grid-cols-2">
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-100 transition hover:border-cyan-400/30 hover:bg-cyan-400/10">
                {link.label}
              </Link>
            ))}
          </div>
        </TableCard>
        <TableCard title="Recommended real operating stack" description="This app is a static assessment prototype, not the production recommendation.">
          <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm leading-7 text-cyan-100">{recommendedOpsStack}</div>
        </TableCard>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <TableCard title="Active PO radar" description="Immediate next actions across the seeded orders.">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-400">
              <tr>
                <th className="pb-3 pr-4">PO</th>
                <th className="pb-3 pr-4">Item</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 pr-4">Priority</th>
                <th className="pb-3">Next action</th>
              </tr>
            </thead>
            <tbody>
              {purchaseOrders.map((po) => (
                <tr key={po.poNumber} className="border-t border-white/10 align-top">
                  <td className="py-3 pr-4 text-white">{po.poNumber}</td>
                  <td className="py-3 pr-4 text-slate-200">{po.itemName}</td>
                  <td className="py-3 pr-4">
                    <StatusChip label={po.status} />
                  </td>
                  <td className="py-3 pr-4">
                    <StatusChip label={po.priority} />
                  </td>
                  <td className="py-3 text-slate-300">{po.nextAction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableCard>
        <TableCard title="Alert queue" description="Highest-signal items surfaced from PO and shipment logic.">
          <div className="space-y-3">
            {purchaseOrders.flatMap((po) =>
              getPoAlerts(po).map((alert) => (
                <div key={`${po.poNumber}-${alert}`} className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4">
                  <p className="text-sm font-medium text-amber-100">
                    {po.poNumber} | {alert}
                  </p>
                  <p className="mt-1 text-sm text-amber-50/85">{po.itemName}</p>
                </div>
              )),
            )}
          </div>
        </TableCard>
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        <TableCard title="Vendor region mix">
          <div className="grid gap-3">
            {Object.entries(vendorMix).map(([region, count]) => (
              <div key={region} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-200">{region}</span>
                  <span className="text-lg font-semibold text-white">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </TableCard>
        <TableCard title="Shipment watchlist">
          <div className="space-y-3">
            {shipments.map((shipment) => (
              <div key={shipment.poNumber} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-white">{shipment.poNumber}</p>
                    <p className="text-sm text-slate-300">{shipment.itemName}</p>
                  </div>
                  <StatusChip label={shipment.customsStatus} />
                </div>
              </div>
            ))}
          </div>
        </TableCard>
        <TableCard title="Vendor health">
          <div className="space-y-3">
            {vendorScorecards.map((scorecard) => (
              <div key={scorecard.vendor} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-medium text-white">{scorecard.vendor}</p>
                <p className="mt-1 text-sm text-slate-300">Weighted score: {getVendorScore(scorecard)}/100</p>
              </div>
            ))}
          </div>
        </TableCard>
      </div>
    </div>
  );
}
