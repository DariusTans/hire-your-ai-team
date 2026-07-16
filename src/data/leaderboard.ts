import { agents } from "./agents";
import type { LeaderboardEntry } from "../types/leaderboard";

interface RawEntry {
  agentId: LeaderboardEntry["agentId"];
  roleLabel: string;
  avatarBg: string;
  hires: string;
  barPercent: number;
  trend: string;
}

const raw: RawEntry[] = [
  { agentId: "meen", roleLabel: "โค้ชค้นหา Purpose", avatarBg: "#B57BFF", hires: "92", barPercent: 39, trend: "+27%" },
  { agentId: "frame", roleLabel: "ฟรอนต์เอนด์", avatarBg: "#B57BFF", hires: "3", barPercent: 28, trend: "+14%" },
  { agentId: "bank", roleLabel: "แบ็กเอนด์", avatarBg: "#06D6A0", hires: "2", barPercent: 26, trend: "+9%" },
  { agentId: "mint", roleLabel: "โปรดักต์ดีไซเนอร์", avatarBg: "#FF7BAC", hires: "2", barPercent: 26, trend: "+6%" },
  { agentId: "atom", roleLabel: "หัวหน้าทีม", avatarBg: "#FFD23F", hires: "1", barPercent: 23, trend: "+4%" },
  { agentId: "prae", roleLabel: "โปรเจกต์เมเนเจอร์", avatarBg: "#4CC9F0", hires: "1", barPercent: 23, trend: "+3%" },
  { agentId: "frank", roleLabel: "Content Creator", avatarBg: "#FF7BAC", hires: "1", barPercent: 23, trend: "+21%" },
  { agentId: "pix", roleLabel: "Web Design", avatarBg: "#06D6A0", hires: "1", barPercent: 23, trend: "+18%" },
  { agentId: "proud", roleLabel: "Personal Brand", avatarBg: "#B57BFF", hires: "1", barPercent: 23, trend: "+27%" },
];

export const leaderboard: LeaderboardEntry[] = raw.map((entry) => ({
  ...entry,
  name: agents[entry.agentId].name,
  image: agents[entry.agentId].image,
}));
