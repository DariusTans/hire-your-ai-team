import type { CSSProperties } from "react";
import styles from "./ImagePlaceholder.module.css";

interface ImagePlaceholderProps {
  label: string;
  aspectRatio?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Stands in for the design tool's `image-slot` drag-and-drop widget, which
 * isn't ported (see Readme.md / planning.md) — just a labeled placeholder box.
 */
export function ImagePlaceholder({ label, aspectRatio, className, style }: ImagePlaceholderProps) {
  const classes = [styles.placeholder, className].filter(Boolean).join(" ");
  return (
    <div className={classes} style={{ aspectRatio, ...style }}>
      {label}
    </div>
  );
}
