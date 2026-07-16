import type { ReactNode } from "react";
import { Card } from "../Card";
import styles from "./BrowserFrame.module.css";

interface BrowserFrameProps {
  headerRight?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function BrowserFrame({ headerRight, children, className }: BrowserFrameProps) {
  return (
    <Card className={className} style={{ overflow: "hidden" }}>
      <div className={styles.header}>
        <span className={`${styles.dot} ${styles["dot-red"]}`} />
        <span className={`${styles.dot} ${styles["dot-yellow"]}`} />
        <span className={`${styles.dot} ${styles["dot-green"]}`} />
        {headerRight ? <div className={styles["header-right"]}>{headerRight}</div> : null}
      </div>
      <div className={styles.content}>{children}</div>
    </Card>
  );
}
