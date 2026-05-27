import { EmailDraftCard } from "@/components/email-draft-card";
import { SectionHeader } from "@/components/section-header";
import { StatusChip } from "@/components/status-chip";
import { TableCard } from "@/components/table-card";
import { TopSummaryBar } from "@/components/top-summary-bar";
import { rfqQuotes, templateEmails } from "@/lib/data";
import { formatCurrency, getBestQuote, getRfqScore } from "@/lib/utils";

export default function RfqSelectionPage() {
  const bestQuote = getBestQuote(rfqQuotes);

  return (
    <div className="space-y-6">
      <TopSummaryBar page="RFQ and Vendor Selection" />
      <SectionHeader
        eyebrow="Phase 1"
        title="Three-quote RFQ comparison for a custom-machined aluminum optical mount."
        description="New parts require comparative quotes and explicit tradeoffs across price, lead time, compliance, risk, and support. The recommendation is derived from a visible weighted score."
      />
      <TableCard title="RFQ comparison table" description="At least 3 quotes for the custom-machined aluminum optical mount.">
        <table className="min-w-full text-left text-sm">
          <thead className="text-slate-400">
            <tr>
              <th className="pb-3 pr-4">Vendor</th>
              <th className="pb-3 pr-4">Quoted price</th>
              <th className="pb-3 pr-4">Lead time</th>
              <th className="pb-3 pr-4">Technical compliance</th>
              <th className="pb-3 pr-4">MOQ</th>
              <th className="pb-3 pr-4">Payment terms</th>
              <th className="pb-3 pr-4">Warranty/support</th>
              <th className="pb-3 pr-4">Shipping/import risk</th>
              <th className="pb-3 pr-4">Quote validity</th>
              <th className="pb-3 pr-4">Risk notes</th>
              <th className="pb-3">Weighted score</th>
            </tr>
          </thead>
          <tbody>
            {rfqQuotes.map((quote) => {
              const score = getRfqScore(quote);
              return (
                <tr key={quote.vendor} className="border-t border-white/10 align-top">
                  <td className="py-3 pr-4 text-white">
                    <div className="flex items-center gap-2">
                      {quote.vendor}
                      {quote.vendor === bestQuote.vendor ? <StatusChip label="Recommended" /> : null}
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-slate-200">{formatCurrency(quote.quotedPrice)}</td>
                  <td className="py-3 pr-4 text-slate-200">{quote.leadTimeDays} days</td>
                  <td className="py-3 pr-4 text-slate-200">{quote.technicalCompliance}%</td>
                  <td className="py-3 pr-4 text-slate-200">{quote.moq}</td>
                  <td className="py-3 pr-4 text-slate-200">{quote.paymentTerms}</td>
                  <td className="py-3 pr-4 text-slate-200">{quote.warrantySupport}</td>
                  <td className="py-3 pr-4 text-slate-200">{quote.shippingImportRisk}/5</td>
                  <td className="py-3 pr-4 text-slate-200">{quote.quoteValidity}</td>
                  <td className="py-3 pr-4 text-slate-200">{quote.riskNotes}</td>
                  <td className="py-3 font-semibold text-cyan-200">{score}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </TableCard>
      <TableCard title="Selection recommendation" description="Highest score balances speed, cost, and technical confidence.">
        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm leading-7 text-cyan-100">
          Recommend <strong>{bestQuote.vendor}</strong> for the current lot. It clears the technical bar while staying closer to budget than Munich OptoFab and with lower schedule/import risk than Shenzhen Precise Motion for this integration window.
        </div>
      </TableCard>
      <EmailDraftCard title={templateEmails[0].title} subject={templateEmails[0].subject} body={templateEmails[0].body} />
    </div>
  );
}
