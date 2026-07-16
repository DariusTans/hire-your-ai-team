import { Section } from "../../components/layout/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Card } from "../../components/ui/Card";
import { howItWorksSteps } from "../../data/howItWorks";
import styles from "./HowItWorks.module.css";

export function HowItWorks() {
  return (
    <Section id="how">
      <SectionHeading kicker="เริ่มใน 3 ขั้นตอน" title="ได้ทีมมาทำงานง่ายกว่าที่คิด" />
      <div className={styles.grid}>
        {howItWorksSteps.map((step) => (
          <Card key={step.number} background={step.bgColor} className={styles.stepCard}>
            <div className={styles.stepNumber}>{step.number}</div>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepDescription}>{step.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
