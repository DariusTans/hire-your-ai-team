import { Section } from "../../components/layout/Section";
import { Card } from "../../components/ui/Card";
import { heroTeam } from "../../data/heroTeam";
import styles from "./HeroMarquee.module.css";

export function HeroMarquee() {
  const loop = [...heroTeam, ...heroTeam];

  return (
    <Section padding="8px 28px 64px">
      <Card background="var(--color-yellow)" className={styles.stage}>
        <div className={styles.track}>
          {loop.map((member, index) => (
            <div
              key={`${member.agentId}-${index}`}
              className={styles.member}
              aria-hidden={index >= heroTeam.length}
            >
              <img src={member.image} alt={member.name} className={styles.memberImage} />
              <span className={styles.caption}>{member.caption}</span>
            </div>
          ))}
        </div>
        <div className={styles.footStrip} />
      </Card>
    </Section>
  );
}
