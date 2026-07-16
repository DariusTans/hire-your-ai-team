import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  kickerColor?: string;
  descriptionColor?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  kickerColor = "var(--color-accent)",
  descriptionColor,
  align = "center",
  className,
}: SectionHeadingProps) {
  const classes = [styles.heading, styles[`align-${align}`], className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <p className={styles.kicker} style={{ color: kickerColor }}>
        // {kicker}
      </p>
      <h2 className={description ? `${styles.title} ${styles["title-with-description"]}` : styles.title}>
        {title}
      </h2>
      {description ? (
        <p className={styles.description} style={descriptionColor ? { color: descriptionColor } : undefined}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
