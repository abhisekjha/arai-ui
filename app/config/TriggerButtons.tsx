"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { Play, RefreshCw, Mail } from "lucide-react";

type Trigger = "run" | "replies" | "followups";

export default function TriggerButtons() {
  const [loading, setLoading] = useState<Trigger | null>(null);
  const [results, setResults] = useState<Record<Trigger, string>>({
    run: "",
    replies: "",
    followups: "",
  });

  async function trigger(type: Trigger) {
    setLoading(type);
    try {
      if (type === "run") await api.triggerRun();
      if (type === "replies") await api.triggerReplyCheck();
      if (type === "followups") await api.triggerFollowups();
      setResults((r) => ({ ...r, [type]: "Started ✓" }));
      setTimeout(() => setResults((r) => ({ ...r, [type]: "" })), 3000);
    } catch {
      setResults((r) => ({ ...r, [type]: "Error" }));
    } finally {
      setLoading(null);
    }
  }

  const buttons = [
    { type: "run" as Trigger, label: "Run Pipeline", icon: Play, desc: "Find + research + queue outreach" },
    { type: "replies" as Trigger, label: "Check Replies", icon: RefreshCw, desc: "Scan inbox for new responses" },
    { type: "followups" as Trigger, label: "Send Follow-ups", icon: Mail, desc: "Send scheduled follow-up emails" },
  ];

  return (
    <div className="space-y-3">
      {buttons.map(({ type, label, icon: Icon, desc }) => (
        <div key={type} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
          <div className="flex items-center gap-3">
            <Icon size={16} className="text-gray-400" />
            <div>
              <p className="text-sm font-medium text-white">{label}</p>
              <p className="text-xs text-gray-500">{desc}</p>
            </div>
          </div>
          <button
            onClick={() => trigger(type)}
            disabled={loading !== null}
            className="px-3 py-1.5 bg-brand text-white text-xs rounded-lg disabled:opacity-40 hover:bg-brand-dark transition-colors min-w-[64px]"
          >
            {results[type] || (loading === type ? "…" : "Run")}
          </button>
        </div>
      ))}
    </div>
  );
}
