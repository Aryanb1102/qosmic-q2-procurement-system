"use client";

import { useMemo, useState } from "react";
import { StatusChip } from "@/components/status-chip";
import { vendors } from "@/lib/data";

const categoryOptions = ["all", "optics", "FSMs", "encoders", "machining", "photonics", "electronics", "catalog"];
const statusOptions = ["all", "Preferred", "Backup", "Trial"];

export function VendorFilters() {
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(
    () =>
      vendors.filter((vendor) => {
        const categoryOk = category === "all" || vendor.relevantCategories.includes(category);
        const statusOk = status === "all" || vendor.status === status;
        return categoryOk && statusOk;
      }),
    [category, status],
  );

  return (
    <section className="panel rounded-2xl p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Filterable vendor roster</h2>
          <p className="text-sm text-slate-300">Capabilities, regions, and backup coverage for sourcing decisions.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-100">
            {categoryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-100">
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-5 grid gap-4 xl:grid-cols-2">
        {filtered.map((vendor) => (
          <div key={vendor.company} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-white">{vendor.company}</h3>
                <p className="mt-1 text-sm text-slate-300">{vendor.countryRegion}</p>
              </div>
              <StatusChip label={vendor.status} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {vendor.relevantCategories.map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 bg-slate-950/40 px-2.5 py-1 text-xs text-slate-200">
                  {tag}
                </span>
              ))}
            </div>
            <dl className="mt-4 grid gap-3 text-sm text-slate-300">
              <div>
                <dt className="text-slate-400">Capabilities</dt>
                <dd>{vendor.capabilities.join(", ")}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Contacts</dt>
                <dd>{vendor.contacts.join(" | ")}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Lead time / MOQ</dt>
                <dd>
                  {vendor.leadTimeRange} | {vendor.moq}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Constraints</dt>
                <dd>{vendor.exportImportConstraints}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
