export type AgentId =
  | "atom"
  | "prae"
  | "mint"
  | "bank"
  | "frame"
  | "proud"
  | "frank"
  | "pix"
  | "meen";

export interface AgentSkill {
  title: string;
  description: string;
}

export interface AgentChangelogEntry {
  version: string;
  description: string;
}

export interface AgentWorkSample {
  id: string;
  placeholder: string;
  screenshot?: string;
}

export interface Agent {
  id: AgentId;
  name: string;
  /** Base role label. The free-lead agent's "(ฟรี)" suffix is appended at display time. */
  role: string;
  image: string;
  /** Signature accent color used for the avatar tile and modal header. */
  accentColor: string;
  version: string;
  released: string;
  /** Short summary shown on the team grid card. */
  cardSummary: string;
  /** Longer intro shown in the agent detail modal. */
  intro: string;
  how: string[];
  skills: AgentSkill[];
  changelog: AgentChangelogEntry[];
  workSamples: AgentWorkSample[];
  /** True only for "มีน" — the free lead-magnet coach with no install footer in its modal. */
  isFreeLead?: boolean;
  /**
   * Static path to a downloadable file (served from `public/`). When set, the lead form
   * triggers an immediate download after saving the email. Used only for the free lead. */
  downloadUrl?: string;
}
