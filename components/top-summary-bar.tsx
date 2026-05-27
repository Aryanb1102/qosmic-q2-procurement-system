import { getDashboardMetrics } from "@/lib/utils";

export function TopSummaryBar({ page }: { page: string }) {
  const metrics = getDashboardMetrics();

  return (
    <section className="panel rounded-[28px] p-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80">Command Center</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">{page}</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Active POs</p>
            <p className="mt-1 text-xl font-semibold text-white">{metrics.activeOrders}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Critical Path</p>
            <p className="mt-1 text-xl font-semibold text-white">{metrics.criticalOrders}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Live Alerts</p>
            <p className="mt-1 text-xl font-semibold text-white">{metrics.overdueAlerts}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Vendor Reviews</p>
            <p className="mt-1 text-xl font-semibold text-white">{metrics.vendorReviewCount}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
