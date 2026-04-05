"use client";
import { useState } from "react";
import { api } from "@/lib/api";

export default function DryRunToggle({ enabled }: { enabled: boolean }) {
  const [dryRun, setDryRun] = useState(enabled);
  const [loading, setLoading] = useState(false);

  async function toggle() {
    setLoading(true);
    try {
      const data = (await api.toggleDryRun()) as { dry_run: boolean };
      setDryRun(data.dry_run);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none disabled:opacity-50 ${
        dryRun ? "bg-amber-500" : "bg-green-500"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
          dryRun ? "translate-x-1" : "translate-x-6"
        }`}
      />
    </button>
  );
}
