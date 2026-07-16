import { useCallback, useState } from "react";
import type { AgentId } from "../../types/agent";

export function useAgentModal() {
  const [openAgentId, setOpenAgentId] = useState<AgentId | null>(null);

  const openAgent = useCallback((id: AgentId) => setOpenAgentId(id), []);
  const closeAgent = useCallback(() => setOpenAgentId(null), []);

  return { openAgentId, openAgent, closeAgent };
}
