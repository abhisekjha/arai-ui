import { api } from "@/lib/api";
import type { Activity } from "@/lib/types";

export const revalidate = 30;

export default async function ActivityPage() {
  let activity: Activity[] = [];
  try {
    const data = (await api.activity(200)) as { activity: Activity[] };
    activity = data.activity;
  } catch {
    /* empty */
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Activity Log</h1>
        <p className="text-sm text-gray-500 mt-0.5">{activity.length} events</p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800">
              {["Time", "Prospect", "Action", "Details"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {activity.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-gray-600 text-sm">
                  No activity yet.
                </td>
              </tr>
            )}
            {activity.map((a, i) => (
              <tr key={i} className="hover:bg-gray-800/40 transition-colors">
                <td className="px-4 py-3 text-gray-600 text-xs whitespace-nowrap">{a.time_ago}</td>
                <td className="px-4 py-3 text-gray-300 font-medium">{a.prospect_name}</td>
                <td className="px-4 py-3">
                  <span className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded font-mono">
                    {a.action}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500 text-xs">{a.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
