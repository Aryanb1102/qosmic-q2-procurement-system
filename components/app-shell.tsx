import Link from "next/link";
import { ReactNode } from "react";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/request-form", label: "Internal Request Form" },
  { href: "/machining-checklist", label: "Custom Machining Checklist" },
  { href: "/vendors", label: "Vendor Database" },
  { href: "/rfq-selection", label: "RFQ and Vendor Selection" },
  { href: "/catalog-path", label: "Fast-Track Catalog Path" },
  { href: "/po-tracker", label: "PO Tracker" },
  { href: "/shipments", label: "Shipment Tracker" },
  { href: "/inspection", label: "Incoming Inspection" },
  { href: "/scorecard", label: "Vendor Scorecard" },
  { href: "/email-templates", label: "Email Templates" },
  { href: "/automation-map", label: "AI Automation Map" },
  { href: "/schema", label: "Sheets/Airtable Template Schema" },
  { href: "/cost-model", label: "Cost Model / Tool Stack" },
  { href: "/architecture", label: "Architecture" },
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <div className="mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 gap-6 px-4 py-4 lg:grid-cols-[300px_minmax(0,1fr)] lg:px-6">
        <aside className="panel grid-line rounded-[28px] p-5 lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:overflow-y-auto">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/80">QOSMIC Prototype</p>
            <h1 className="mt-3 text-2xl font-semibold text-white">Procurement Command Center</h1>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Static procurement operations prototype for a seed-stage optical ground-station company.
            </p>
          </div>
          <nav className="mt-8 grid gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-100">
            Recommended real stack: Google Form or Tally Form -&gt; Google Sheet or Airtable -&gt; Apps Script/Gmail automation -&gt; Slack alerts -&gt; Drive folders -&gt; inspection records -&gt; vendor scorecards.
          </div>
        </aside>
        <main className="space-y-6 py-2">{children}</main>
      </div>
    </div>
  );
}
