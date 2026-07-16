import type { CSSProperties, ElementType, ReactNode } from "react";

interface SectionProps {
  id?: string;
  as?: ElementType;
  padding?: string;
  maxWidth?: number;
  background?: string;
  backgroundImage?: string;
  borderTop?: boolean;
  borderBottom?: boolean;
  className?: string;
  outerStyle?: CSSProperties;
  children: ReactNode;
}

/**
 * Constrains content to a centered max-width column, optionally wrapped in a
 * full-bleed colored/bordered band (used by Work Showcase, Free Lead Magnet, Final CTA).
 */
export function Section({
  id,
  as: Tag = "section",
  padding = "56px 28px",
  maxWidth = 1180,
  background,
  backgroundImage,
  borderTop,
  borderBottom,
  className,
  outerStyle,
  children,
}: SectionProps) {
  return (
    <Tag
      id={id}
      style={{
        background,
        backgroundImage,
        borderTop: borderTop ? "var(--border)" : undefined,
        borderBottom: borderBottom ? "var(--border)" : undefined,
        ...outerStyle,
      }}
    >
      <div className={className} style={{ maxWidth, margin: "0 auto", padding }}>
        {children}
      </div>
    </Tag>
  );
}
