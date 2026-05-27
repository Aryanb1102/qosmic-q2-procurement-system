import { SectionHeader } from "@/components/section-header";
import { TableCard } from "@/components/table-card";
import { TopSummaryBar } from "@/components/top-summary-bar";

type SchemaTable = {
  name: string;
  description: string;
  columns: string[];
};

const schemaTables: SchemaTable[] = [
  {
    name: "Purchase Requests",
    description: "Intake layer for every new internal request before RFQ or catalog procurement starts.",
    columns: [
      "request_id",
      "part_description",
      "quantity",
      "specs_tolerances",
      "required_by_date",
      "budget_code",
      "design_document_link",
      "new_vs_reorder",
      "subsystem",
      "requester",
      "technical_owner",
      "estimated_amount",
      "custom_machining",
      "catalog_component",
      "single_source",
      "approval_path",
      "request_status",
    ],
  },
  {
    name: "Vendors",
    description: "Supplier memory for sourcing options, categories, constraints, and operating status.",
    columns: [
      "vendor_id",
      "company",
      "country_region",
      "contacts",
      "email",
      "capabilities",
      "categories",
      "past_performance",
      "payment_terms",
      "lead_time_range",
      "MOQ",
      "preferred_backup_trial_status",
      "notes",
    ],
  },
  {
    name: "RFQs",
    description: "One row per vendor response so quote comparison and recommendation logic stay visible.",
    columns: [
      "rfq_id",
      "request_id",
      "vendor_id",
      "date_sent",
      "response_due",
      "quoted_price",
      "lead_time",
      "technical_compliance",
      "payment_terms",
      "shipping_import_risk",
      "quote_validity",
      "weighted_score",
      "recommendation",
    ],
  },
  {
    name: "Purchase Orders",
    description: "Execution tracker for commercial, schedule, and risk status after approval.",
    columns: [
      "po_number",
      "request_id",
      "vendor_id",
      "item_name",
      "category",
      "amount_inr",
      "budget_code",
      "status",
      "priority",
      "expected_ship_date",
      "expected_delivery_date",
      "approval_path",
      "risk_flag",
      "next_action",
    ],
  },
  {
    name: "Shipments",
    description: "Import and logistics visibility once a purchase order has shipped.",
    columns: [
      "po_number",
      "country_of_origin",
      "HS_code",
      "invoice_value",
      "estimated_import_duty",
      "freight_forwarder",
      "tracking_number",
      "customs_broker",
      "customs_status",
      "insurance_required",
      "insured_value",
      "expected_clearance_date",
      "actual_clearance_date",
      "documents_received",
    ],
  },
  {
    name: "Incoming Inspection",
    description: "Receiving-quality record for both machined and optical components.",
    columns: [
      "inspection_id",
      "po_number",
      "inspection_type",
      "drawing_revision_match",
      "material_certificate",
      "critical_dimensions_result",
      "optical_surface_quality",
      "wavefront_error_report",
      "coating_reflectivity_report",
      "clear_aperture_verified",
      "accepted_or_rejected",
      "inspector",
      "inspection_date",
      "evidence_link",
    ],
  },
  {
    name: "Vendor Scorecards",
    description: "Rolling supplier governance after 10 completed orders.",
    columns: [
      "vendor_id",
      "completed_order_count",
      "on_time_delivery_score",
      "quality_acceptance_score",
      "technical_compliance_score",
      "responsiveness_score",
      "cost_competitiveness_score",
      "documentation_score",
      "recovery_score",
      "weighted_total",
      "review_trigger",
    ],
  },
  {
    name: "Alerts",
    description: "Operational follow-up queue for Slack and email draft generation.",
    columns: [
      "alert_id",
      "po_number",
      "alert_type",
      "trigger_condition",
      "owner",
      "due_date",
      "status",
      "slack_message_draft",
      "email_draft",
    ],
  },
];

export default function SchemaPage() {
  return (
    <div className="space-y-6">
      <TopSummaryBar page="Sheets/Airtable Template Schema" />
      <SectionHeader
        eyebrow="No-Code Operating Database"
        title="Recommended table schema for Google Sheets, Airtable, or Notion."
        description="This page describes the practical operating database a non-developer can maintain in Google Sheets, Airtable, or Notion. The submitted webapp remains the working static prototype; this schema is the recommended no-code system of record behind the real workflow."
      />
      <TableCard title="How to use this schema" description="Choose the tool based on operator comfort, not engineering complexity.">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200">
            <strong className="text-white">Google Sheets</strong>
            <p className="mt-2">Best when cost must stay near zero and the operator already lives in Google Workspace.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200">
            <strong className="text-white">Airtable</strong>
            <p className="mt-2">Best when linked records, filtered views, and lightweight forms are worth paying a bit for.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200">
            <strong className="text-white">Notion</strong>
            <p className="mt-2">Best when the same operator wants docs, vendor notes, and database views in one place.</p>
          </div>
        </div>
      </TableCard>
      <div className="grid gap-6">
        {schemaTables.map((table) => (
          <TableCard key={table.name} title={table.name} description={table.description}>
            <table className="min-w-full text-left text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th className="pb-3 pr-4">Column</th>
                  <th className="pb-3">Recommended use</th>
                </tr>
              </thead>
              <tbody>
                {table.columns.map((column) => (
                  <tr key={column} className="border-t border-white/10">
                    <td className="py-3 pr-4 font-mono text-cyan-200">{column}</td>
                    <td className="py-3 text-slate-200">
                      {table.name} field used in the no-code operating database and mirrored conceptually by the prototype screens.
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableCard>
        ))}
      </div>
    </div>
  );
}
