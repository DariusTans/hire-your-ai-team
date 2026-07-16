import type { LeaderboardEntry } from "../../types/leaderboard";
import { Card } from "../../components/ui/Card";
import { Avatar } from "../../components/ui/Avatar";
import { ProgressBar } from "../../components/ui/ProgressBar";
import styles from "./LeaderboardRow.module.css";

interface LeaderboardRowProps {
  entry: LeaderboardEntry;
  rank: number;
}

const medals: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };

export function LeaderboardRow({ entry, rank }: LeaderboardRowProps) {
  const medal = medals[rank];
  const rankLabel = medal ?? `#${rank}`;
  const rowBg = rank === 1 ? "var(--color-yellow)" : "var(--color-white)";
  const barColor = rank <= 3 ? "var(--color-accent)" : "var(--color-accent-2)";

  return (
    <Card background={rowBg} className={styles.row}>
      <div className={styles.rankBox} style={{ fontSize: medal ? "22px" : "17px" }}>
        {rankLabel}
      </div>
      <Avatar src={entry.image} alt={entry.name} shape="circle" width={58} height={58} background={entry.avatarBg} />
      <div className={styles.info}>
        <div className={styles.nameRow}>
          <span className={styles.name}>{entry.name}</span>
          <span className={styles.role}>{entry.roleLabel}</span>
        </div>
        <ProgressBar percent={entry.barPercent} fillColor={barColor} />
      </div>
      <div className={styles.stats}>
        <div className={styles.hires}>{entry.hires}</div>
        <div className={styles.hiresLabel}>ครั้ง</div>
        <span className={styles.trend}>▲ {entry.trend}</span>
      </div>
    </Card>
  );
}
