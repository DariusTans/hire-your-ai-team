import type { AgentId } from "./agent";

export interface LeaderboardEntry {
  agentId: AgentId;
  name: string;
  /** Short role label for the leaderboard row (distinct from the agent's full role). */
  roleLabel: string;
  image: string;
  avatarBg: string;
  hires: string;
  barPercent: number;
  trend: string;
}
