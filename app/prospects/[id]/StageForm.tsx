"use client";
import { useState } from "react";
import { api } from "@/lib/api";

export default function StageForm({
  id,
  currentStage,
  stages,
}: {
  id: string;
  currentStage: string;
  stages: string[];
}) {
  const [stage, setStage] = useState(currentStage);
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    try {
      await api.updateStage(id, stage);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex gap-2">
      <select
        value={stage}
        onChange={(e) => setStage(e.target.value)}
        className="flex-1 bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-brand"
      >
        {stages.map((s) => (
          <option key={s} value={s}>
            {s.replace("_", " ")}
          </option>
        ))}
      </select>
      <button
        onClick={save}
        disabled={saving || stage === currentStage}
        className="px-3 py-2 bg-brand text-white text-sm rounded-lg disabled:opacity-40 hover:bg-brand-dark transition-colors"
      >
        {saving ? "…" : "Save"}
      </button>
    </div>
  );
}
