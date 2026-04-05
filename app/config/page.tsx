import { api } from "@/lib/api";
import type { ConfigData } from "@/lib/types";
import { CheckCircle, XCircle } from "lucide-react";
import TriggerButtons from "./TriggerButtons";
import DryRunToggle from "./DryRunToggle";

export const revalidate = 0;

export default async function ConfigPage() {
  let config: ConfigData = { dry_run: true, max_per_day: 10, env_vars: [], llm_provider: "auto" };
  try {
    config = (await api.config()) as ConfigData;
  } catch {
    /* empty */
  }

  const allSet = config.env_vars.every((v) => v.set);

  return (
    <div className="p-8 space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Config</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          LLM provider: <span className="text-white">{config.llm_provider}</span> · Max{" "}
          {config.max_per_day} prospects/day
        </p>
      </div>

      {/* Dry run toggle */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-white text-sm">Dry Run Mode</h2>
            <p className="text-xs text-gray-500 mt-1">
              When enabled, no emails are sent. Pipeline runs but outreach is simulated.
            </p>
          </div>
          <DryRunToggle enabled={config.dry_run} />
        </div>
      </div>

      {/* Manual triggers */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
        <h2 className="font-semibold text-white text-sm">Manual Triggers</h2>
        <TriggerButtons />
      </div>

      {/* Env vars */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-white text-sm">Environment Variables</h2>
          <span className={`text-xs px-2 py-0.5 rounded font-medium ${allSet ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
            {config.env_vars.filter((v) => v.set).length}/{config.env_vars.length} set
          </span>
        </div>
        <div className="space-y-2">
          {config.env_vars.map((v) => (
            <div key={v.name} className="flex items-center gap-3">
              {v.set
                ? <CheckCircle size={14} className="text-green-400 shrink-0" />
                : <XCircle size={14} className="text-red-400 shrink-0" />}
              <span className={`text-sm font-mono ${v.set ? "text-gray-300" : "text-red-400"}`}>
                {v.name}
              </span>
              {!v.set && (
                <span className="text-xs text-red-500 ml-auto">missing</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
