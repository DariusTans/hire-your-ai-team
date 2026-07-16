import { agents } from "./agents";
import type { AgentId } from "../types/agent";
import type { HeroTeamMember } from "../types/content";

const heroLineup: { agentId: AgentId; caption: string }[] = [
  { agentId: "atom", caption: "อะตอม · หัวหน้าทีม" },
  { agentId: "prae", caption: "แพร · โปรเจกต์เมเนเจอร์" },
  { agentId: "mint", caption: "มิ้นท์ · ดีไซเนอร์" },
  { agentId: "bank", caption: "แบงค์ · แบ็กเอนด์" },
  { agentId: "frame", caption: "เฟรม · ฟรอนต์เอนด์" },
  { agentId: "proud", caption: "พราว · Personal Brand" },
  { agentId: "frank", caption: "แฟรงค์ · Content Creator" },
  { agentId: "pix", caption: "พิกซ์ · Web Design" },
];

export const heroTeam: HeroTeamMember[] = heroLineup.map(({ agentId, caption }) => {
  const agent = agents[agentId];
  return { agentId, name: agent.name, caption, image: agent.image };
});
