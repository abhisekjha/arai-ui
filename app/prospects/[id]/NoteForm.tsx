"use client";
import { useState } from "react";
import { api } from "@/lib/api";

export default function NoteForm({ id }: { id: string }) {
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  async function save() {
    if (!note.trim()) return;
    setSaving(true);
    try {
      await api.addNote(id, note);
      setNote("");
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-2">
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Add a note…"
        rows={3}
        className="w-full bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-3 py-2 resize-none focus:outline-none focus:border-brand placeholder:text-gray-600"
      />
      <button
        onClick={save}
        disabled={saving || !note.trim()}
        className="px-3 py-1.5 bg-brand text-white text-sm rounded-lg disabled:opacity-40 hover:bg-brand-dark transition-colors"
      >
        {done ? "Saved ✓" : saving ? "…" : "Add note"}
      </button>
    </div>
  );
}
