export type TeamTabId = "software" | "content" | "sales" | "marketing";

export interface TeamTab {
  id: TeamTabId;
  label: string;
  icon: string;
}

export interface ComingSoonTeam {
  id: Exclude<TeamTabId, "software">;
  icon: string;
  title: string;
  description: string;
  roles: string[];
  badgeColor: string;
  tagTint: string;
}
