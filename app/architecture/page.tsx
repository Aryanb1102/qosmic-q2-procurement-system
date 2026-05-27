import { ArchitectureStack } from "@/components/architecture-stack";
import { SectionHeader } from "@/components/section-header";
import { TopSummaryBar } from "@/components/top-summary-bar";

export default function ArchitecturePage() {
  return (
    <div className="space-y-6">
      <TopSummaryBar page="Architecture" />
      <SectionHeader
        eyebrow="System Design"
        title="Static prototype architecture alongside the recommended operating workflow."
        description="The prototype proves the operating logic visually. The production recommendation keeps the system editable by one non-developer without custom backend work."
      />
      <div className="grid gap-6 xl:grid-cols-2">
        <ArchitectureStack title="Prototype" steps={["Static Webapp", "Seed JSON", "Browser Logic", "Generated Templates", "Dashboard Screenshots"]} />
        <ArchitectureStack title="Recommended production system" steps={["Request Form", "Sheet/Airtable", "Approval Rules", "Apps Script Email/Slack Alerts", "PO Tracker", "Shipment Tracker", "Inspection Records", "Vendor Scorecard"]} />
      </div>
    </div>
  );
}
