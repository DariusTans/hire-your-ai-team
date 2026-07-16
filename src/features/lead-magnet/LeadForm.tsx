import styles from "./LeadForm.module.css";

interface LeadFormProps {
  pickedName: string;
  pickedRole: string;
  email: string;
  submitted: boolean;
  submitting: boolean;
  error: string;
  onEmailChange: (value: string) => void;
  onSubmit: () => void;
  onReset: () => void;
}

export function LeadForm({
  pickedName,
  pickedRole,
  email,
  submitted,
  submitting,
  error,
  onEmailChange,
  onSubmit,
  onReset,
}: LeadFormProps) {
  return (
    <div className={styles.box}>
      {submitted ? (
        <div className={styles.success}>
          <div className={styles.successIcon}>✅</div>
          <h3 className={styles.successTitle}>ส่งลิงก์ดาวน์โหลดให้แล้ว!</h3>
          <p className={styles.successText}>
            เราส่งลิงก์ติดตั้ง <b className={styles.highlightYellow}>{pickedName}</b> ({pickedRole})
            ไปที่ <b className={styles.highlightWhite}>{email}</b> แล้ว เช็กกล่องอีเมลได้เลย
          </p>
          <button type="button" className={styles.resetButton} onClick={onReset}>
            รับอีกตัวฟรี
          </button>
        </div>
      ) : (
        <>
          {error ? <p className={styles.error}>⚠️ {error}</p> : null}
          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault();
              onSubmit();
            }}
          >
            <div className={styles.field}>
              <label className={styles.label} htmlFor="lead-email">
                รับ <b className={styles.highlightYellow}>{pickedName}</b> — {pickedRole} ฟรี
                ส่งไปที่อีเมลของคุณ
              </label>
              <input
                id="lead-email"
                type="email"
                value={email}
                onChange={(event) => onEmailChange(event.target.value)}
                placeholder="you@email.com"
                className={styles.input}
                disabled={submitting}
              />
            </div>
            <button type="submit" className={styles.submitButton} disabled={submitting}>
              {submitting ? "⏳ กำลังส่ง..." : "⬇ ดาวน์โหลดฟรี"}
            </button>
          </form>
          <p className={styles.disclaimer}>เราจะไม่สแปมคุณ · ยกเลิกรับข่าวได้ทุกเมื่อ</p>
        </>
      )}
    </div>
  );
}
