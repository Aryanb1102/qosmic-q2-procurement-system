import { CopyButton } from "@/components/copy-button";

export function EmailDraftCard({
  title,
  subject,
  body,
}: {
  title: string;
  subject: string;
  body: string;
}) {
  const value = `Subject: ${subject}\n\n${body}`;
  return (
    <section className="panel rounded-2xl p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <p className="mt-2 text-sm text-cyan-200">Subject: {subject}</p>
        </div>
        <CopyButton value={value} />
      </div>
      <pre className="whitespace-pre-wrap rounded-2xl border border-white/10 bg-slate-950/50 p-4 text-sm leading-6 text-slate-200">
        {body}
      </pre>
    </section>
  );
}
