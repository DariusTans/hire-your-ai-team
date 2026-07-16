import type { CSSProperties, ReactNode } from "react";
import styles from "./Card.module.css";

interface CardProps {
  as?: "div" | "article";
  background?: string;
  shadow?: "md" | "sm" | "none";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function Card({
  as: Tag = "div",
  background,
  shadow = "md",
  className,
  style,
  children,
}: CardProps) {
  const classes = [styles.card, styles[`shadow-${shadow}`], className].filter(Boolean).join(" ");

  return (
    <Tag className={classes} style={{ ...(background ? { background } : undefined), ...style }}>
      {children}
    </Tag>
  );
}
