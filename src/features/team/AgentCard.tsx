import type { Agent, AgentId } from "../../types/agent";
import { Card } from "../../components/ui/Card";
import { Avatar } from "../../components/ui/Avatar";
import { Badge } from "../../components/ui/Badge";
import styles from "./AgentCard.module.css";

/** Per-instance character image height that matches the original design's card artwork. */
const cardImageHeights: Record<AgentId, number> = {
  atom: 148,
  prae: 162,
  mint: 158,
  bank: 162,
  frame: 162,
  proud: 152,
  frank: 152,
  pix: 152,
  meen: 118,
};

interface AgentCardProps {
  agent: Agent;
  onOpenDetail: (id: AgentId) => void;
}

export function AgentCard({ agent, onOpenDetail }: AgentCardProps) {
  const tags = agent.skills.slice(0, 3).map((skill) => skill.title);

  return (
    <Card as="article" className={styles.card}>
      <Avatar
        src={agent.image}
        alt={agent.name}
        width={120}
        height={168}
        background={agent.accentColor}
        imageHeight={cardImageHeights[agent.id]}
      />
      <div className={styles.body}>
        <h3 className={styles.name}>{agent.name}</h3>
        <p className={styles.role}>{agent.role}</p>
        <p className={styles.summary}>{agent.cardSummary}</p>
        <div className={styles.tags}>
          {tags.map((tag) => (
            <Badge key={tag} background={agent.accentColor}>
              {tag}
            </Badge>
          ))}
        </div>
        <button type="button" className={styles.installButton} onClick={() => onOpenDetail(agent.id)}>
          ＋ ติดตั้ง agent นี้
        </button>
      </div>
    </Card>
  );
}
