import { Section } from "../../components/layout/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { leaderboard } from "../../data/leaderboard";
import { LeaderboardRow } from "./LeaderboardRow";
import styles from "./LeaderboardSection.module.css";

export function LeaderboardSection() {
  return (
    <Section id="ranking">
      <div className={styles.headingWrap}>
        <SectionHeading kicker="อันดับยอดจ้าง" title="agent ที่ถูกจ้างมากที่สุด" />
        <p className={styles.liveNote}>
          <span className={styles.liveDot} /> อัปเดตสด · จำนวนครั้งที่ถูกจ้างเดือนนี้
        </p>
      </div>
      <div className={styles.list}>
        {leaderboard.map((entry, index) => (
          <LeaderboardRow key={entry.agentId} entry={entry} rank={index + 1} />
        ))}
      </div>
      <p className={styles.footnote}>
        เริ่มเก็บสถิติตั้งแต่ 1 ม.ค. 2026 · ▲ คือยอดจ้างที่เพิ่มขึ้นเทียบกับ 30 วันก่อนหน้า ·
        อัปเดตทุกวัน
      </p>
    </Section>
  );
}
