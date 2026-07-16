import type { TeamTab, TeamTabId } from "../../types/team";
import styles from "./TeamTabs.module.css";

interface TeamTabsProps {
  tabs: TeamTab[];
  activeTab: TeamTabId;
  onChange: (id: TeamTabId) => void;
}

export function TeamTabs({ tabs, activeTab, onChange }: TeamTabsProps) {
  return (
    <div className={styles.tabs} role="tablist">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`${styles.tab} ${isActive ? styles.active : ""}`}
          >
            {tab.icon} {tab.label}
          </button>
        );
      })}
    </div>
  );
}
