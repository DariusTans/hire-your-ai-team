import { Modal } from "../../components/ui/Modal";
import { upsellOffer } from "../../data/upsellOffer";
import atomImg from "../../assets/characters/ceo.png";
import styles from "./UpsellModal.module.css";

interface UpsellModalProps {
  accepted: boolean;
  onAccept: () => void;
  onClose: () => void;
}

export function UpsellModal({ accepted, onAccept, onClose }: UpsellModalProps) {
  return (
    <Modal onClose={onClose} zIndex={110} ariaLabel="ข้อเสนอพิเศษ">
      <div className={styles.header} style={{ background: upsellOffer.bg }}>
        <span className={styles.headerTitle}>🎉 ข้อเสนอพิเศษเฉพาะตอนนี้</span>
        <button type="button" className={styles.closeButton} onClick={onClose} aria-label="ปิด">
          ✕
        </button>
      </div>

      {accepted ? (
        <div className={styles.acceptedBody}>
          <div className={styles.acceptedEmoji}>🎊</div>
          <h3 className={styles.acceptedTitle}>เยี่ยม! เพิ่มมาร์คให้แล้ว</h3>
          <p className={styles.acceptedText}>
            เราส่งลิงก์ชำระเงิน {upsellOffer.discountedPrice} และวิธีติดตั้ง{" "}
            <span className={styles.acceptedName}>{upsellOffer.name}</span> ไปที่อีเมลของคุณแล้ว
            ใช้คู่กับมีนได้เลย
          </p>
          <button type="button" className={styles.doneButton} onClick={onClose}>
            เสร็จสิ้น
          </button>
        </div>
      ) : (
        <div className={styles.pendingBody}>
          <div className={styles.avatarWrap} style={{ background: upsellOffer.bg }}>
            <img className={styles.avatarImg} src={atomImg} alt={upsellOffer.name} />
          </div>
          <h3 className={styles.title}>รับ “{upsellOffer.name}” ไปด้วยไหม?</h3>
          <p className={styles.role}>
            {upsellOffer.codename} · {upsellOffer.role}
          </p>
          <p className={styles.pitch}>{upsellOffer.pitch}</p>
          <div className={styles.priceRow}>
            <span className={styles.originalPrice}>{upsellOffer.originalPrice}</span>
            <span className={styles.discountedPrice}>{upsellOffer.discountedPrice}</span>
            <span className={styles.discountBadge}>{upsellOffer.discountLabel}</span>
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.acceptButton} onClick={onAccept}>
              รับ{upsellOffer.name}ในราคา {upsellOffer.discountedPrice}
            </button>
            <button type="button" className={styles.declineButton} onClick={onClose}>
              ไม่เป็นไร ขอบคุณ
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
