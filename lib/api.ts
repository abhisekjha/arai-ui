const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { next: { revalidate: 30 } });
  if (!res.ok) throw new Error(`API ${path} → ${res.status}`);
  return res.json();
}

async function post<T>(path: string, body?: Record<string, string>): Promise<T> {
  const init: RequestInit = { method: "POST", cache: "no-store" };
  if (body) {
    init.headers = { "Content-Type": "application/x-www-form-urlencoded" };
    init.body = new URLSearchParams(body).toString();
  }
  const res = await fetch(`${BASE}${path}`, init);
  if (!res.ok) throw new Error(`API ${path} → ${res.status}`);
  return res.json();
}

export const api = {
  dashboard: () => get("/api/v1/dashboard"),
  prospects: (tier = "all") => get(`/api/v1/prospects?tier=${tier}`),
  prospect: (id: string) => get(`/api/v1/prospects/${id}`),
  updateStage: (id: string, stage: string) =>
    post(`/api/v1/prospects/${id}/update-stage`, { stage }),
  addNote: (id: string, note: string) =>
    post(`/api/v1/prospects/${id}/add-note`, { note }),
  activity: (limit = 100) => get(`/api/v1/activity?limit=${limit}`),
  config: () => get("/api/v1/config"),
  toggleDryRun: () => post("/api/v1/config/toggle-dry-run"),
  triggerRun: () => post("/api/v1/trigger-run"),
  triggerReplyCheck: () => post("/api/v1/trigger-reply-check"),
  triggerFollowups: () => post("/api/v1/trigger-followups"),
};
