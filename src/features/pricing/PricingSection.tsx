import { Section } from "../../components/layout/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { pricingPlans } from "../../data/pricingPlans";
import { PricingCard } from "./PricingCard";
import styles from "./PricingSection.module.css";

export function PricingSection() {
  return (
    <Section id="pricing" padding="64px 28px">
      <SectionHeading
        kicker="แพ็กเกจ"
        title="เลือกทีมที่เหมาะกับคุณ"
        description="เริ่มฟรี อัปเกรดเมื่อพร้อม ยกเลิกได้ทุกเมื่อ"
      />
      <div className={styles.grid}>
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} />
        ))}
      </div>
    </Section>
  );
}
