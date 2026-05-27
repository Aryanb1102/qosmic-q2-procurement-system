import { EmailDraftCard } from "@/components/email-draft-card";
import { SectionHeader } from "@/components/section-header";
import { TopSummaryBar } from "@/components/top-summary-bar";
import { criticalPathEmailSequence, templateEmails } from "@/lib/data";

export default function EmailTemplatesPage() {
  return (
    <div className="space-y-6">
      <TopSummaryBar page="Email Templates" />
      <SectionHeader
        eyebrow="Communication"
        title="Copyable procurement email drafts only, with no mail integration."
        description="The prototype does not send email. It generates reusable drafts for RFQs, follow-ups, negotiation, and critical-path escalation."
      />
      <div className="grid gap-6 xl:grid-cols-3">
        {templateEmails.map((template) => (
          <EmailDraftCard key={template.title} title={template.title} subject={template.subject} body={template.body} />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        {criticalPathEmailSequence.map((template) => (
          <EmailDraftCard key={template.title} title={template.title} subject={template.subject} body={template.body} />
        ))}
      </div>
    </div>
  );
}
