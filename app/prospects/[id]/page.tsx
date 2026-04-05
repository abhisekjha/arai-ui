import { api } from "@/lib/api";
import type { Prospect } from "@/lib/types";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Circle } from "lucide-react";
import StageForm from "./StageForm";
import NoteForm from "./NoteForm";

export const revalidate = 0;

export default async function ProspectDetailPage({ params }: { params: { id: string } }) {
  let prospect: Prospect;
  let stages: string[] = [];
  try {
    const data = (await api.prospect(params.id)) as { prospect: Prospect; stages: string[] };
    prospect = data.prospect;
    stages = data.stages;
  } catch {
    return (
      <div className="p-8">
        <Link href="/prospects" className="text-brand-light text-sm hover:underline">
          ← Back
        </Link>
        <p className="mt-4 text-red-400">Prospect not found.</p>
      </div>
    );
  }

  const p = prospect;

  const checklist = [
    { label: "Outreach sent", done: p.outreach_sent },
    { label: "Follow-up 1", done: p.follow_up_1_sent },
    { label: "Follow-up 2", done: p.follow_up_2_sent },
    { label: "Breakup email", done: p.breakup_sent },
    { label: "Reply received", done: p.reply_received },
    { label: "Meeting booked", done: p.meeting_booked },
  ];

  return (
    <div className="p-8 space-y-6 max-w-4xl">
      <Link href="/prospects" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-white transition-colors">
        <ArrowLeft size={14} /> Back to prospects
      </Link>

      {/* Header */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand/20 flex items-center justify-center text-brand-light text-lg font-bold shrink-0">
            {p.name?.charAt(0) ?? "?"}
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-white">{p.name}</h1>
            <p className="text-gray-400 text-sm mt-0.5">{p.title} · {p.company}</p>
            <p className="text-gray-600 text-xs mt-1">{p.email}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">{p.score}</div>
            <div className="text-xs text-gray-500">score</div>
          </div>
        </div>

        {/* Retailer tags */}
        {p.retailers.length > 0 && (
          <div className="flex gap-2 mt-4 flex-wrap">
            {p.retailers.map((r) => (
              <span key={r} className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-lg">
                {r}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Research summary */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
          <h2 className="font-semibold text-white text-sm">Research</h2>
          <p className="text-sm text-gray-400 leading-relaxed">{p.research_summary || "—"}</p>
          {p.pain_angle && (
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
              <p className="text-xs text-amber-400 font-medium mb-1">Pain angle</p>
              <p className="text-sm text-gray-300">{p.pain_angle}</p>
            </div>
          )}
        </div>

        {/* Sequence checklist */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
          <h2 className="font-semibold text-white text-sm">Sequence Status</h2>
          <div className="space-y-2">
            {checklist.map(({ label, done }) => (
              <div key={label} className="flex items-center gap-3">
                {done
                  ? <CheckCircle size={16} className="text-green-400 shrink-0" />
                  : <Circle size={16} className="text-gray-700 shrink-0" />}
                <span className={`text-sm ${done ? "text-white" : "text-gray-600"}`}>{label}</span>
              </div>
            ))}
          </div>
          {p.reply_classification && (
            <div className="mt-3 text-xs text-gray-500">
              Reply: <span className="text-white font-medium">{p.reply_classification}</span>
            </div>
          )}
        </div>

        {/* Email draft */}
        {p.email_body && (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
            <h2 className="font-semibold text-white text-sm">Outreach Email</h2>
            <p className="text-xs text-gray-500">Subject: {p.email_subject}</p>
            <pre className="text-sm text-gray-400 whitespace-pre-wrap font-sans leading-relaxed">
              {p.email_body}
            </pre>
          </div>
        )}

        {/* Stage + Notes */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
          <h2 className="font-semibold text-white text-sm">Deal Stage</h2>
          <StageForm id={p.airtable_id} currentStage={p.deal_stage} stages={stages} />

          <h2 className="font-semibold text-white text-sm pt-2">Notes</h2>
          {p.notes && (
            <pre className="text-sm text-gray-400 whitespace-pre-wrap font-sans bg-gray-800 rounded-lg p-3 text-xs">
              {p.notes}
            </pre>
          )}
          <NoteForm id={p.airtable_id} />
        </div>
      </div>
    </div>
  );
}
