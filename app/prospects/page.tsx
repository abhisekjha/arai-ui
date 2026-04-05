import { api } from "@/lib/api";
import type { Prospect } from "@/lib/types";
import Link from "next/link";
import clsx from "clsx";

export const revalidate = 30;

const TIER_COLORS: Record<string, string> = {
  hot: "bg-red-500/20 text-red-400",
  warm: "bg-amber-500/20 text-amber-400",
  cold: "bg-gray-700 text-gray-400",
};

const STAGE_COLORS: Record<string, string> = {
  new: "bg-gray-700 text-gray-400",
  contacted: "bg-blue-500/20 text-blue-400",
  replied: "bg-green-500/20 text-green-400",
  demo_booked: "bg-purple-500/20 text-purple-400",
  demo_done: "bg-violet-500/20 text-violet-400",
  proposal: "bg-amber-500/20 text-amber-400",
  closed_won: "bg-emerald-500/20 text-emerald-400",
  closed_lost: "bg-red-500/20 text-red-400",
  not_now: "bg-gray-700 text-gray-500",
  cold: "bg-gray-800 text-gray-600",
};

export default async function ProspectsPage({
  searchParams,
}: {
  searchParams: { tier?: string };
}) {
  const tier = searchParams?.tier ?? "all";
  let prospects: Prospect[] = [];
  try {
    const data = (await api.prospects(tier)) as { prospects: Prospect[] };
    prospects = data.prospects;
  } catch {
    /* empty on error */
  }

  const tiers = ["all", "hot", "warm", "cold"];

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Prospects</h1>
          <p className="text-sm text-gray-500 mt-0.5">{prospects.length} total</p>
        </div>
      </div>

      {/* Tier filter */}
      <div className="flex gap-2">
        {tiers.map((t) => (
          <Link
            key={t}
            href={`/prospects?tier=${t}`}
            className={clsx(
              "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize",
              tier === t
                ? "bg-brand text-white"
                : "bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700"
            )}
          >
            {t}
          </Link>
        ))}
      </div>

      {/* Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800">
              {["Name", "Company", "Title", "Score", "Tier", "Stage", "Signals"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {prospects.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-gray-600 text-sm">
                  No prospects found.
                </td>
              </tr>
            )}
            {prospects.map((p) => (
              <tr key={p.airtable_id} className="hover:bg-gray-800/40 transition-colors">
                <td className="px-4 py-3">
                  <Link
                    href={`/prospects/${p.airtable_id}`}
                    className="font-medium text-white hover:text-brand-light transition-colors"
                  >
                    {p.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-gray-400">{p.company}</td>
                <td className="px-4 py-3 text-gray-500 text-xs max-w-[180px] truncate">
                  {p.title}
                </td>
                <td className="px-4 py-3">
                  <span className="font-semibold text-white">{p.score}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={clsx("px-2 py-0.5 rounded text-[11px] font-medium", TIER_COLORS[p.tier] ?? TIER_COLORS.cold)}>
                    {p.tier}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={clsx("px-2 py-0.5 rounded text-[11px] font-medium", STAGE_COLORS[p.deal_stage] ?? STAGE_COLORS.new)}>
                    {p.deal_stage.replace("_", " ")}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500">
                  <div className="flex gap-1">
                    {p.reply_received && <span title="Replied">💬</span>}
                    {p.meeting_booked && <span title="Demo booked">📅</span>}
                    {p.job_signal && <span title="Job signal">📢</span>}
                    {p.retailers.slice(0, 2).map((r) => (
                      <span key={r} title={r} className="text-[10px] bg-gray-800 px-1 rounded">
                        {r.slice(0, 3)}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
