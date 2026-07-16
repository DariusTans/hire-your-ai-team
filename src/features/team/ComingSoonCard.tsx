import type { ComingSoonTeam } from "../../types/team";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import styles from "./ComingSoonCard.module.css";

interface ComingSoonCardProps {
  team: ComingSoonTeam;
}

export function ComingSoonCard({ team }: ComingSoonCardProps) {
  return (
    <Card className={styles.card}>
      <div className={styles.icon}>{team.icon}</div>
      <Badge
        background={team.badgeColor}
        className={styles.badgeSpacing}
        style={{ padding: "5px 14px", fontSize: "12.5px", fontWeight: 600 }}
      >
        เร็วๆ นี้
      </Badge>
      <h3 className={styles.title}>{team.title}</h3>
      <p className={styles.description}>{team.description}</p>
      <div className={styles.roles}>
        {team.roles.map((role) => (
          <Badge
            key={role}
            background={team.tagTint}
            style={{ padding: "5px 12px", fontSize: "13px", fontWeight: 400 }}
          >
            {role}
          </Badge>
        ))}
      </div>
      <Button href="#install" variant="secondary">
        แจ้งเตือนเมื่อเปิดให้ใช้
      </Button>
    </Card>
  );
}
