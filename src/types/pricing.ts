export interface PricingPlan {
  id: string;
  title: string;
  description: string;
  price: string;
  priceSuffix: string;
  ctaLabel: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
}
