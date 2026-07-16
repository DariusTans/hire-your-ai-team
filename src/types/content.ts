import type { AgentId } from "./agent";

export interface HeroTeamMember {
  agentId: AgentId;
  name: string;
  caption: string;
  image: string;
}

export interface HowItWorksStep {
  number: number;
  title: string;
  description: string;
  bgColor: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface WorkShowcaseItem {
  agentId: AgentId;
  agentName: string;
  agentImage: string;
  avatarBg: string;
  placeholder: string;
  screenshot: string;
  captionDetail: string;
}

export interface UpsellOffer {
  name: string;
  codename: string;
  role: string;
  bg: string;
  pitch: string;
  originalPrice: string;
  discountedPrice: string;
  discountLabel: string;
}
