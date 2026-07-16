import { Section } from "../../components/layout/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { BrowserFrame } from "../../components/ui/BrowserFrame";
import { workShowcase } from "../../data/workShowcase";
import styles from "./WorkShowcase.module.css";

export function WorkShowcase() {
  return (
    <Section
      id="work"
      background="var(--color-accent-2)"
      borderTop
      borderBottom
      padding="64px 28px"
    >
      <SectionHeading
        kicker="ตัวอย่างงานจริง"
        title="ดูผลลัพธ์ที่แต่ละคนทำได้"
        description="ลากรูป screenshot ผลงานของคุณมาวางในช่องด้านล่างได้เลย"
        kickerColor="var(--color-ink)"
        descriptionColor="var(--color-ink)"
      />
      <div className={styles.grid}>
        {workShowcase.map((item) => (
          <figure key={item.agentId} className={styles.figure}>
            <BrowserFrame
              headerRight={
                <>
                  <span className={styles.agentName}>{item.agentName}</span>
                  <img
                    src={item.agentImage}
                    alt={item.agentName}
                    className={styles.agentAvatar}
                    style={{ background: item.avatarBg }}
                  />
                </>
              }
            >
              <img
                src={item.screenshot}
                alt={item.captionDetail}
                className={styles.screenshot}
              />
            </BrowserFrame>
            <figcaption className={styles.caption}>
              <strong>{item.agentName}</strong> · {item.captionDetail}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
