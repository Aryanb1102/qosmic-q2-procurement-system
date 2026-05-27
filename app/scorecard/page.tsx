import { ScoreBar } from "@/components/score-bar";
import { SectionHeader } from "@/components/section-header";
import { StatusChip } from "@/components/status-chip";
import { TableCard } from "@/components/table-card";
import { TopSummaryBar } from "@/components/top-summary-bar";
import { vendorScorecards } from "@/lib/data";
import { getVendorScore, getVendorTriggers } from "@/lib/utils";

export default function ScorecardPage() {
  return (
    <div className="space-y-6">
      <TopSummaryBar page="Vendor Scorecard" />
      <SectionHeader
        eyebrow="Phase 3"
        title="Weighted vendor quality scorecards after 10 completed orders."
        description="Seven metrics convert procurement experience into explicit supplier governance, with freeze and backup-vendor triggers tied to delivery, quality, and documentation behavior."
      />
      <div className="grid gap-6 xl:grid-cols-3">
        {vendorScorecards.map((scorecard) => {
          const score = getVendorScore(scorecard);
          const triggers = getVendorTriggers(scorecard);
          return (
            <TableCard key={scorecard.vendor} title={scorecard.vendor} description={`Weighted score: ${score}/100`}>
              <div className="space-y-4">
                <ScoreBar label="On-time delivery" score={scorecard.metrics.onTimeDelivery} />
                <ScoreBar label="Quality acceptance rate" score={scorecard.metrics.qualityAcceptance} />
                <ScoreBar label="Technical compliance" score={scorecard.metrics.technicalCompliance} />
                <ScoreBar label="Responsiveness" score={scorecard.metrics.responsiveness} />
                <ScoreBar label="Cost competitiveness" score={scorecard.metrics.costCompetitiveness} />
                <ScoreBar label="Documentation completeness" score={scorecard.metrics.documentationCompleteness} />
                <ScoreBar label="Escalation/recovery behavior" score={scorecard.metrics.escalationRecovery} />
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                  Completed orders: {scorecard.completedOrders} | Rejected last 10: {scorecard.rejectedOrdersLast10} | Late critical deliveries: {scorecard.lateCriticalDeliveries} | Missing documentation orders: {scorecard.missingDocumentationOrders}
                </div>
                <div className="flex flex-wrap gap-2">
                  {triggers.length ? triggers.map((trigger) => <StatusChip key={trigger} label={trigger} />) : <StatusChip label="Healthy vendor" />}
                </div>
              </div>
            </TableCard>
          );
        })}
      </div>
    </div>
  );
}
