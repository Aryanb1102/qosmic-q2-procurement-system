import { SectionHeader } from "@/components/section-header";
import { TopSummaryBar } from "@/components/top-summary-bar";
import { VendorFilters } from "@/components/vendor-filters";

export default function VendorsPage() {
  return (
    <div className="space-y-6">
      <TopSummaryBar page="Vendor Database" />
      <SectionHeader
        eyebrow="Vendor Intelligence"
        title="Capability-aware vendor memory instead of relying on inbox archaeology."
        description="Vendors are tagged by category, region, constraints, and operating status so RFQs and backups are visible before a component becomes urgent."
      />
      <VendorFilters />
    </div>
  );
}
