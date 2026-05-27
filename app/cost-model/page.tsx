import { SectionHeader } from "@/components/section-header";
import { TableCard } from "@/components/table-card";
import { TopSummaryBar } from "@/components/top-summary-bar";
import { costModel, recommendedOpsStack } from "@/lib/data";

export default function CostModelPage() {
  return (
    <div className="space-y-6">
      <TopSummaryBar page="Cost Model / Tool Stack" />
      <SectionHeader
        eyebrow="Operating Model"
        title="A realistic one-operator procurement stack that stays under $200/month."
        description="The prototype is intentionally zero-cost and static. The recommended real workflow uses commodity SaaS and lightweight automation instead of custom software."
      />
      <TableCard title="Recommended actual stack">
        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm leading-7 text-cyan-100">{recommendedOpsStack}</div>
      </TableCard>
      <TableCard title="Cost model">
        <table className="min-w-full text-left text-sm">
          <thead className="text-slate-400">
            <tr>
              <th className="pb-3 pr-4">Layer</th>
              <th className="pb-3 pr-4">Stack</th>
              <th className="pb-3 pr-4">Monthly cost</th>
              <th className="pb-3">Note</th>
            </tr>
          </thead>
          <tbody>
            {costModel.map((row) => (
              <tr key={row.layer} className="border-t border-white/10 align-top">
                <td className="py-3 pr-4 text-white">{row.layer}</td>
                <td className="py-3 pr-4 text-slate-200">{row.stack}</td>
                <td className="py-3 pr-4 text-cyan-200">{row.monthlyCost}</td>
                <td className="py-3 text-slate-200">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>
    </div>
  );
}
