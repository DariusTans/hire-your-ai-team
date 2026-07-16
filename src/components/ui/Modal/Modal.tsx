import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Modal.module.css";

interface ModalProps {
  onClose: () => void;
  children: ReactNode;
  align?: "start" | "center";
  maxWidth?: number;
  zIndex?: number;
  ariaLabel?: string;
}

export function Modal({
  onClose,
  children,
  align = "center",
  maxWidth = 520,
  zIndex = 100,
  ariaLabel,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    panelRef.current?.focus();
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className={`${styles.backdrop} ${styles[`align-${align}`]}`}
      style={{ zIndex }}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className={styles.panel}
        style={{ maxWidth }}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        tabIndex={-1}
      >
        {children}
      </div>
    </div>
  );
}
