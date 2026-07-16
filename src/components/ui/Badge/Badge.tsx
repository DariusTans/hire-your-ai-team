import type { CSSProperties, ReactNode } from "react";
import styles from "./Badge.module.css";

interface BadgeProps {
  background: string;
  color?: string;
  border?: "sm" | "md";
  rounded?: "radius" | "pill";
  size?: "xs" | "sm" | "md";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function Badge({
  background,
  color,
  border = "sm",
  rounded = "radius",
  size = "sm",
  className,
  style,
  children,
}: BadgeProps) {
  const classes = [
    styles.badge,
    styles[`border-${border}`],
    styles[`rounded-${rounded}`],
    styles[`size-${size}`],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} style={{ background, color, ...style }}>
      {children}
    </span>
  );
}
