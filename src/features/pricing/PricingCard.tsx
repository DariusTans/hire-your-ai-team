import type { PricingPlan } from "../../types/pricing";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import styles from "./PricingCard.module.css";

interface PricingCardProps {
  plan: PricingPlan;
}

export function PricingCard({ plan }: PricingCardProps) {
  const classes = [styles.card, plan.highlighted ? styles.highlighted : ""].filter(Boolean).join(" ");

  return (
    <Card background={plan.highlighted ? "var(--color-accent)" : undefined} className={classes}>
      {plan.badge ? <span className={styles.badge}>{plan.badge}</span> : null}
      <h3 className={styles.title}>{plan.title}</h3>
      <p className={styles.description}>{plan.description}</p>
      <div className={styles.priceRow}>
        <span className={styles.price}>{plan.price}</span>
        <span className={styles.priceSuffix}>{plan.priceSuffix}</span>
      </div>
      <Button
        href="#install"
        variant={plan.highlighted ? "primary" : "secondary"}
        fullWidth
        className={styles.cta}
        style={
          plan.highlighted
            ? {
                background: "var(--color-yellow)",
                color: "var(--color-ink)",
                fontWeight: 700,
                boxShadow: "var(--shadow-sm)",
              }
            : undefined
        }
      >
        {plan.ctaLabel}
      </Button>
      <ul className={styles.features}>
        {plan.features.map((feature) => (
          <li key={feature}>
            <span className={styles.check}>✓</span> {feature}
          </li>
        ))}
      </ul>
    </Card>
  );
}
