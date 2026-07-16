import { agents } from "./agents";
import type { AgentId } from "../types/agent";

const lineup: { agentId: AgentId; height: number }[] = [
  { agentId: "atom", height: 64 },
  { agentId: "prae", height: 74 },
  { agentId: "mint", height: 68 },
  { agentId: "bank", height: 74 },
  { agentId: "frame", height: 74 },
];

export const finalCtaLineup = lineup.map(({ agentId, height }) => ({
  agentId,
  height,
  image: agents[agentId].image,
  name: agents[agentId].name,
}));
