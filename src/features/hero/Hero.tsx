import { Section } from "../../components/layout/Section";
import { Button } from "../../components/ui/Button";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <Section id="top" as="header" padding="66px 28px 36px" className={styles.header}>
      <div className={styles.badge}>
        <span className={styles.badgeDot} />
        ทำงานบน Claude · ติดตั้งเป็นปลั๊กอินในคลิกเดียว
      </div>
      <h1 className={styles.title}>
        จ้างทีม <span className={styles.accent}>AI</span> มืออาชีพ
        <br />
        มาลุยงานให้ธุรกิจคุณ
      </h1>
      <p className={styles.subtitle}>
        ทีม AI ครบวงจรที่ติดตั้งบน Claude ได้ในคลิกเดียว ไม่ต้องจ้างพนักงานประจำ
        ไม่ต้องรอสัมภาษณ์ เริ่มด้วยทีมพัฒนาซอฟต์แวร์ — Content, Sales และ Marketing กำลังตามมา
      </p>
      <div className={styles.actions}>
        <Button href="#install" variant="primary" size="lg">
          ติดตั้งทีม AI ของคุณ
        </Button>
        <Button href="#team" variant="secondary" size="lg">
          ดูทีมทั้งหมด →
        </Button>
      </div>
      <p className={styles.note}>เริ่มฟรี · ไม่ต้องใช้บัตรเครดิต</p>
    </Section>
  );
}
