export interface Prospect {
  airtable_id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  linkedin_url: string;
  score: number;
  tier: "hot" | "warm" | "cold";
  deal_stage: string;
  research_summary: string;
  pain_angle: string;
  email_subject: string;
  email_body: string;
  outreach_sent: boolean;
  follow_up_1_sent: boolean;
  follow_up_2_sent: boolean;
  breakup_sent: boolean;
  reply_received: boolean;
  reply_classification: string;
  meeting_booked: boolean;
  meeting_datetime: string;
  do_not_contact: boolean;
  notes: string;
  retailers: string[];
  job_signal: boolean;
}

export interface Activity {
  action: string;
  details: string;
  timestamp: string;
  time_ago: string;
  prospect_name: string;
}

export interface FunnelStage {
  label: string;
  count: number;
}

export interface DashboardData {
  stats: {
    total: number;
    hot: number;
    contacted: number;
    replied: number;
    demos: number;
    reply_rate: number;
  };
  hot_prospects: Prospect[];
  activity: Activity[];
  funnel: FunnelStage[];
  dry_run: boolean;
  date: string;
}

export interface ConfigData {
  dry_run: boolean;
  max_per_day: number;
  env_vars: { name: string; set: boolean }[];
  llm_provider: string;
}
