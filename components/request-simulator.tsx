"use client";

import { useMemo, useState } from "react";
import { StatusChip } from "@/components/status-chip";
import { approvalRules, internalRequest } from "@/lib/data";
import { getApprovalPath } from "@/lib/utils";

export function RequestSimulator() {
  const [amount, setAmount] = useState(internalRequest.estimatedAmount);
  const [customMachined, setCustomMachined] = useState(internalRequest.customMachined);
  const [singleSource, setSingleSource] = useState(internalRequest.singleSource);

  const approvalPath = useMemo(
    () =>
      getApprovalPath({
        ...internalRequest,
        estimatedAmount: amount,
        customMachined,
        singleSource,
      }),
    [amount, customMachined, singleSource],
  );

  return (
    <section className="panel rounded-2xl p-5">
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-white">Approval Path Simulator</h2>
        <p className="text-sm text-slate-300">
          Thresholds protect cash at 18L/month burn while avoiding a founder bottleneck for low-value catalog purchases.
        </p>
      </div>
      <div className="mt-5 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
          <label className="grid gap-2 text-sm text-slate-200">
            Estimated amount
            <input
              type="range"
              min={10000}
              max={500000}
              step={5000}
              value={amount}
              onChange={(event) => setAmount(Number(event.target.value))}
            />
            <span className="text-cyan-200">₹{amount.toLocaleString("en-IN")}</span>
          </label>
          <label className="flex items-center gap-3 text-sm text-slate-200">
            <input type="checkbox" checked={customMachined} onChange={(event) => setCustomMachined(event.target.checked)} />
            Custom-machined yes/no
          </label>
          <label className="flex items-center gap-3 text-sm text-slate-200">
            <input type="checkbox" checked={singleSource} onChange={(event) => setSingleSource(event.target.checked)} />
            Single-source yes/no
          </label>
          <div className="flex flex-wrap gap-2">
            {approvalRules.map((rule) => (
              <StatusChip key={rule.label} label={rule.label} />
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/80">Computed approval path</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {approvalPath.map((step) => (
              <StatusChip key={step} label={step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
