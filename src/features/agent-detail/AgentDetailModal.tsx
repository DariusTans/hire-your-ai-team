import { useState } from "react";
import type { AgentId } from "../../types/agent";
import { Modal } from "../../components/ui/Modal";
import { Avatar } from "../../components/ui/Avatar";
import { ImagePlaceholder } from "../../components/ui/ImagePlaceholder";
import { Button } from "../../components/ui/Button";
import { agents } from "../../data/agents";
import styles from "./AgentDetailModal.module.css";

interface AgentDetailModalProps {
  agentId: AgentId | null;
  onClose: () => void;
}

export function AgentDetailModal({ agentId, onClose }: AgentDetailModalProps) {
  const [followedIds, setFollowedIds] = useState<ReadonlySet<AgentId>>(new Set());

  if (!agentId) return null;

  const isFollowed = followedIds.has(agentId);
  const toggleFollow = () => {
    setFollowedIds((prev) => {
      const next = new Set(prev);
      if (next.has(agentId)) {
        next.delete(agentId);
      } else {
        next.add(agentId);
      }
      return next;
    });
  };

  const agent = agents[agentId];
  const displayRole = agent.isFreeLead ? `${agent.role} (ฟรี)` : agent.role;

  return (
    <Modal onClose={onClose} align="start" maxWidth={900} ariaLabel={agent.name}>
      <div className={styles.header} style={{ background: agent.accentColor }}>
        <Avatar
          src={agent.image}
          alt={agent.name}
          width={88}
          height={116}
          background="var(--color-white)"
          imageHeight={106}
        />
        <div className={styles.headerInfo}>
          <h3 className={styles.name}>{agent.name}</h3>
          <p className={styles.role}>{displayRole}</p>
          <div className={styles.badges}>
            <span className={styles.versionBadge}>เวอร์ชันปัจจุบัน · {agent.version}</span>
            <span className={styles.releasedBadge}>{agent.released}</span>
          </div>
        </div>
        <button type="button" className={styles.closeButton} onClick={onClose} aria-label="ปิด">
          ✕
        </button>
      </div>

      <div className={styles.body}>
        <p className={styles.intro}>{agent.intro}</p>

        <h4 className={styles.sectionTitle}>⚙️ การทำงานโดยรวม</h4>
        <div className={styles.howList}>
          {agent.how.map((step, index) => (
            <div key={step} className={styles.howStep}>
              <span className={styles.howNumber}>{index + 1}</span>
              <p className={styles.howText}>{step}</p>
            </div>
          ))}
        </div>

        <h4 className={styles.sectionTitle}>🧰 skill ที่มี</h4>
        <div className={styles.skillsGrid}>
          {agent.skills.map((skill) => (
            <div key={skill.title} className={styles.skillCard}>
              <div className={styles.skillTitle}>{skill.title}</div>
              <div className={styles.skillDescription}>{skill.description}</div>
            </div>
          ))}
        </div>

        <h4 className={styles.sectionTitle}>🖼 ตัวอย่างผลงาน</h4>
        <div className={styles.samplesGrid}>
          {agent.workSamples.map((sample) => (
            <div key={sample.id} className={styles.sampleTile}>
              {sample.screenshot ? (
                <img
                  src={sample.screenshot}
                  alt={sample.placeholder}
                  className={styles.sampleImage}
                />
              ) : (
                <ImagePlaceholder label={sample.placeholder} />
              )}
            </div>
          ))}
        </div>

        <h4 className={styles.sectionTitle}>🕑 ประวัติเวอร์ชัน</h4>
        <div className={styles.changelog}>
          {agent.changelog.map((entry, index) => (
            <div
              key={entry.version}
              className={styles.changelogRow}
              style={{ background: index === 0 ? "#FFF3C4" : "var(--color-white)" }}
            >
              <span className={styles.changelogVersion}>{entry.version}</span>
              <span className={styles.changelogDescription}>{entry.description}</span>
            </div>
          ))}
        </div>
      </div>

      {!agent.isFreeLead ? (
        <div className={styles.footer}>
          <p className={styles.footerNote}>
            {isFollowed
              ? `จะแจ้งเตือนทันทีเมื่อ ${agent.name} เปิดให้ติดตั้ง`
              : "ยังไม่เปิดให้ติดตั้ง · กดติดตามเพื่อรับแจ้งเตือนเมื่อเปิดตัว"}
          </p>
          <Button variant={isFollowed ? "secondary" : "primary"} onClick={toggleFollow}>
            {isFollowed ? `✓ ติดตามแล้ว` : `🔔 กดติดตามไว้`}
          </Button>
        </div>
      ) : null}
    </Modal>
  );
}
