import { useState } from "react";
import type { AgentId } from "../../types/agent";
import type { TeamTabId } from "../../types/team";
import { Section } from "../../components/layout/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { agents, softwareTeamOrder } from "../../data/agents";
import { teamTabs } from "../../data/teamTabs";
import { comingSoonTeams } from "../../data/comingSoonTeams";
import { TeamTabs } from "./TeamTabs";
import { AgentCard } from "./AgentCard";
import { ComingSoonCard } from "./ComingSoonCard";
import styles from "./TeamSection.module.css";

interface TeamSectionProps {
  onOpenAgent: (id: AgentId) => void;
}

export function TeamSection({ onOpenAgent }: TeamSectionProps) {
  const [activeTab, setActiveTab] = useState<TeamTabId>("software");
  const comingSoonTeam = comingSoonTeams.find((team) => team.id === activeTab);

  return (
    <Section id="team">
      <div className={styles.headingWrap}>
        <SectionHeading
          kicker="ทีมของเรา"
          title="เลือกทีม AI ที่คุณต้องการ"
          description="เริ่มด้วยทีมพัฒนาซอฟต์แวร์ที่พร้อมใช้งานแล้ววันนี้ อีกหลายทีมกำลังตามมา"
        />
        <p className={styles.note}>🧩 ติดตั้งทีละ agent หรือยกทั้งทีมเป็นชุดก็ได้</p>
      </div>

      <TeamTabs tabs={teamTabs} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === "software" ? (
        <div className={styles.grid}>
          {softwareTeamOrder.map((agentId) => (
            <AgentCard key={agentId} agent={agents[agentId]} onOpenDetail={onOpenAgent} />
          ))}
        </div>
      ) : comingSoonTeam ? (
        <ComingSoonCard team={comingSoonTeam} />
      ) : null}
    </Section>
  );
}
