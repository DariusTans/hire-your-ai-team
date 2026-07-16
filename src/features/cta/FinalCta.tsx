import { Section } from "../../components/layout/Section";
import { Button } from "../../components/ui/Button";
import { finalCtaLineup } from "../../data/finalCtaLineup";
import styles from "./FinalCta.module.css";

export function FinalCta() {
  return (
    <Section id="install" padding="20px 28px 80px">
      <div className={styles.box}>
        <div className={styles.lineup}>
          {finalCtaLineup.map((member) => (
            <img
              key={member.agentId}
              src={member.image}
              alt={member.name}
              style={{ height: member.height }}
              className={styles.lineupImage}
            />
          ))}
        </div>
        <h2 className={styles.title}>พร้อมให้ทีม AI เริ่มงานหรือยัง?</h2>
        <p className={styles.subtitle}>
          ติดตั้งเป็นปลั๊กอินบน Claude ในคลิกเดียว แล้วให้ทีมลงมือทำงานให้คุณได้ทันที
        </p>
        <Button
          href="#top"
          variant="primary"
          style={{
            fontWeight: 700,
            fontSize: "18px",
            padding: "16px 36px",
            border: "3px solid var(--color-bg)",
            boxShadow: "5px 5px 0 rgba(255,248,231,0.3)",
          }}
        >
          ติดตั้งทีม AI ของคุณ
        </Button>
        <p className={styles.note}>เริ่มฟรี · ไม่ต้องใช้บัตรเครดิต · ยกเลิกได้ทุกเมื่อ</p>
      </div>
    </Section>
  );
}
