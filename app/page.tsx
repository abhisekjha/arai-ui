import { api } from "@/lib/api";
import type { DashboardData } from "@/lib/types";
import { TrendingUp, Users, Mail, MessageSquare, Calendar } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";

export const revalidate = 30;

const TIER_COLORS: Record<string, string> = {
  hot: "bg-red-500/20 text-red-400",
  warm: "bg-amber-500/20 text-amber-400",
  cold: "bg-blue-500/20 text-blue-400",
};

export default async function DashboardPage() {
  let data: DashboardData;
  try {
    data = (await api.dashboard()) as DashboardData;
  } catch {
    return (
      <div className="p-8 text-red-400">
        Could not reach Aria backend. Check NEXT_PUBLIC_API_URL.
      </div>
    );
  }

  const { stats, hot_prospects, activity, funnel, dry_run, date } = data;
  const funnelMax = Math.max(...funnel.map((s) => s.count), 1);

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">{date}</p>
        </div>
        {dry_run && (
          <span className="text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full font-medium">
            DRY RUN — no emails sent
          </span>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Total", value: stats.total, icon: Users, color: "text-gray-400" },
          { label: "Hot", value: stats.hot, icon: TrendingUp, color: "text-red-400" },
          { label: "Contacted", value: stats.contacted, icon: Mail, color: "text-blue-400" },
          { label: "Replied", value: stats.replied, icon: MessageSquare, color: "text-green-400", sub: `${stats.reply_rate}%` },
          { label: "Demos", value: stats.demos, icon: Calendar, color: "text-purple-400" },
        ].map(({ label, value, icon: Icon, color, sub }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-500 font-medium">{label}</span>
              <Icon size={14} className={color} />
            </div>
            <div className="text-2xl font-bold text-white">{value}</div>
            {sub && <div className="text-xs text-gray-500 mt-0.5">{sub} rate</div>}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hot Prospects */}
        <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl">
          <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between">
            <h2 className="font-semibold text-white text-sm">Hot Prospects</h2>
            <Link href="/prospects?tier=hot" className="text-xs text-brand-light hover:underline">
              View all →
            </Link>
          </div>
          <div className="divide-y divide-gray-800">
            {hot_prospects.length === 0 && (
              <p className="px-5 py-8 text-sm text-gray-600 text-center">No hot prospects yet.</p>
            )}
            {hot_prospects.map((p) => (
              <Link
                key={p.airtable_id}
                href={`/prospects/${p.airtable_id}`}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-800/50 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-brand/20 flex items-center justify-center text-brand-light text-xs font-bold shrink-0">
                  {p.name?.charAt(0) ?? "?"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{p.name}</div>
                  <div className="text-xs text-gray-500 truncate">
                    {p.title} · {p.company}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-semibold text-white">{p.score}</div>
                  <div className={clsx("text-[10px] px-1.5 py-0.5 rounded font-medium mt-0.5", TIER_COLORS[p.tier])}>
                    {p.tier}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Funnel */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl">
          <div className="px-5 py-4 border-b border-gray-800">
            <h2 className="font-semibold text-white text-sm">Pipeline Funnel</h2>
          </div>
          <div className="px-5 py-4 space-y-3">
            {funnel.map((stage) => (
              <div key={stage.label}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-400">{stage.label}</span>
                  <span className="text-white font-medium">{stage.count}</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand rounded-full transition-all"
                    style={{ width: `${(stage.count / funnelMax) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity feed */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl">
        <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between">
          <h2 className="font-semibold text-white text-sm">Recent Activity</h2>
          <Link href="/activity" className="text-xs text-brand-light hover:underline">
            View all →
          </Link>
        </div>
        <div className="divide-y divide-gray-800">
          {activity.length === 0 && (
            <p className="px-5 py-8 text-sm text-gray-600 text-center">No activity yet.</p>
          )}
          {activity.map((a, i) => (
            <div key={i} className="flex items-start gap-3 px-5 py-3">
              <div className="w-1.5 h-1.5 rounded-full bg-brand mt-2 shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="text-sm text-gray-300">{a.prospect_name}</span>
                <span className="text-sm text-gray-500"> — {a.details || a.action}</span>
              </div>
              <span className="text-xs text-gray-600 shrink-0">{a.time_ago}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
