import { SectionHeader } from "@/components/section-header";
import { StatusChip } from "@/components/status-chip";
import { TableCard } from "@/components/table-card";
import { TopSummaryBar } from "@/components/top-summary-bar";
import { shipments } from "@/lib/data";
import { formatCurrency, getShipmentAlerts } from "@/lib/utils";

export default function ShipmentsPage() {
  return (
    <div className="space-y-6">
      <TopSummaryBar page="International Shipment Tracker" />
      <SectionHeader
        eyebrow="Phase 2"
        title="Import, customs, insurance, and document visibility for cross-border hardware procurement."
        description="Shipments are tracked separately from PO state because customs friction, missing documents, and insurance gaps often create delays after a vendor has technically shipped."
      />
      <TableCard title="Shipment tracker">
        <table className="min-w-full text-left text-sm">
          <thead className="text-slate-400">
            <tr>
              {[
                "PO",
                "item",
                "country of origin",
                "HS code",
                "invoice value",
                "estimated import duty",
                "freight forwarder",
                "AWB/tracking number",
                "customs broker",
                "customs status",
                "insurance required",
                "insured value",
                "high-value optics flag",
                "expected clearance date",
                "actual clearance date",
                "documents received",
              ].map((header) => (
                <th key={header} className="pb-3 pr-4">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shipments.map((shipment) => (
              <tr key={shipment.poNumber} className="border-t border-white/10 align-top">
                <td className="py-3 pr-4 text-white">{shipment.poNumber}</td>
                <td className="py-3 pr-4 text-slate-200">{shipment.itemName}</td>
                <td className="py-3 pr-4 text-slate-200">{shipment.countryOfOrigin}</td>
                <td className="py-3 pr-4 text-slate-200">{shipment.hsCode}</td>
                <td className="py-3 pr-4 text-slate-200">{formatCurrency(shipment.invoiceValue)}</td>
                <td className="py-3 pr-4 text-slate-200">{formatCurrency(shipment.estimatedImportDuty)}</td>
                <td className="py-3 pr-4 text-slate-200">{shipment.freightForwarder}</td>
                <td className="py-3 pr-4 text-slate-200">{shipment.awbTrackingNumber}</td>
                <td className="py-3 pr-4 text-slate-200">{shipment.customsBroker}</td>
                <td className="py-3 pr-4">
                  <StatusChip label={shipment.customsStatus} />
                </td>
                <td className="py-3 pr-4 text-slate-200">{shipment.insuranceRequired ? "Yes" : "No"}</td>
                <td className="py-3 pr-4 text-slate-200">{formatCurrency(shipment.insuredValue)}</td>
                <td className="py-3 pr-4 text-slate-200">{shipment.highValueOpticsFlag ? "Yes" : "No"}</td>
                <td className="py-3 pr-4 text-slate-200">{shipment.expectedClearanceDate}</td>
                <td className="py-3 pr-4 text-slate-200">{shipment.actualClearanceDate ?? "Pending"}</td>
                <td className="py-3 text-slate-200">
                  Invoice {shipment.documentsReceived.invoice ? "Y" : "N"} | Packing List {shipment.documentsReceived.packingList ? "Y" : "N"} | COO {shipment.documentsReceived.coo ? "Y" : "N"} | Insurance {shipment.documentsReceived.insurance ? "Y" : "N"} | Datasheet/CoC {shipment.documentsReceived.datasheetOrCoc ? "Y" : "N"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>
      <TableCard title="Shipment alert state">
        <div className="space-y-3">
          {shipments.map((shipment) => (
            <div key={shipment.poNumber} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-medium text-white">
                {shipment.poNumber} | {shipment.itemName}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {getShipmentAlerts(shipment).map((alert) => (
                  <StatusChip key={alert} label={alert} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </TableCard>
    </div>
  );
}
