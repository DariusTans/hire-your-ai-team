import styles from "./ProgressBar.module.css";

interface ProgressBarProps {
  percent: number;
  fillColor: string;
  className?: string;
}

export function ProgressBar({ percent, fillColor, className }: ProgressBarProps) {
  const classes = [styles.track, className].filter(Boolean).join(" ");
  return (
    <div className={classes}>
      <div className={styles.fill} style={{ width: `${percent}%`, background: fillColor }} />
    </div>
  );
}
