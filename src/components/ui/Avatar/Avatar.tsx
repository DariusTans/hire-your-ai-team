import styles from "./Avatar.module.css";

interface AvatarProps {
  src?: string;
  alt: string;
  width: number | string;
  height: number | string;
  background: string;
  shape?: "rect" | "circle";
  /** Rect shape only: explicit pixel height for the character image (it "stands" at the bottom of the tile). */
  imageHeight?: number;
  borderWidth?: "sm" | "md";
  placeholderLabel?: string;
  className?: string;
}

export function Avatar({
  src,
  alt,
  width,
  height,
  background,
  shape = "rect",
  imageHeight,
  borderWidth = "md",
  placeholderLabel,
  className,
}: AvatarProps) {
  const classes = [
    styles.container,
    styles[`shape-${shape}`],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      style={{
        width,
        height,
        background,
        borderWidth: borderWidth === "sm" ? "var(--border-width-sm)" : "var(--border-width)",
      }}
    >
      {src ? (
        shape === "circle" ? (
          <img src={src} alt={alt} className={styles["image-circle"]} />
        ) : (
          <img
            src={src}
            alt={alt}
            className={styles["image-rect"]}
            style={imageHeight ? { height: imageHeight } : { height: "100%" }}
          />
        )
      ) : (
        <span className={styles.placeholder}>{placeholderLabel}</span>
      )}
    </div>
  );
}
