import { SectionHeader } from "@/components/section-header";
import { TableCard } from "@/components/table-card";
import { TopSummaryBar } from "@/components/top-summary-bar";
import { automationMap } from "@/lib/data";

export default function AutomationMapPage() {
  return (
    <div className="space-y-6">
      <TopSummaryBar page="AI Automation Map" />
      <SectionHeader
        eyebrow="Automation Boundaries"
        title="Where AI should help and where humans still have to own the decision."
        description="The value is in drafting, summarization, and alerting. Technical approval, vendor choice, quality acceptance, and budget exceptions remain human judgments."
      />
      <TableCard title="AI / human responsibility map">
        <table className="min-w-full text-left text-sm">
          <thead className="text-slate-400">
            <tr>
              <th className="pb-3 pr-4">Process step</th>
              <th className="pb-3 pr-4">What AI can automate</th>
              <th className="pb-3">What must remain human judgment</th>
            </tr>
          </thead>
          <tbody>
            {automationMap.map((row) => (
              <tr key={row.processStep} className="border-t border-white/10 align-top">
                <td className="py-3 pr-4 text-white">{row.processStep}</td>
                <td className="py-3 pr-4 text-slate-200">{row.aiCanAutomate}</td>
                <td className="py-3 text-slate-200">{row.humanJudgment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>
    </div>
  );
}
