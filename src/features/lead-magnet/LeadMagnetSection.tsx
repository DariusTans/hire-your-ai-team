import type { AgentId } from "../../types/agent";
import { Section } from "../../components/layout/Section";
import { Card } from "../../components/ui/Card";
import { Avatar } from "../../components/ui/Avatar";
import { Badge } from "../../components/ui/Badge";
import { agents } from "../../data/agents";
import { useLeadCapture } from "./useLeadCapture";
import { LeadForm } from "./LeadForm";
import { UpsellModal } from "./UpsellModal";
import styles from "./LeadMagnetSection.module.css";

interface LeadMagnetSectionProps {
  onOpenAgent: (id: AgentId) => void;
}

export function LeadMagnetSection({ onOpenAgent }: LeadMagnetSectionProps) {
  const meen = agents.meen;
  const tags = meen.skills.slice(0, 3).map((skill) => skill.title);
  const lead = useLeadCapture({
    agentId: meen.id,
    source: "lead-magnet",
    downloadUrl: meen.downloadUrl,
  });

  return (
    <Section
      id="free"
      background="var(--color-purple)"
      backgroundImage="radial-gradient(rgba(26,26,46,0.12) 1.5px, transparent 1.5px)"
      outerStyle={{ backgroundSize: "14px 14px" }}
      borderTop
      borderBottom
      padding="66px 28px"
      maxWidth={1040}
    >
      <div className={styles.headingWrap}>
        <span className={styles.giftBadge}>🎁 ฟรี ไม่มีค่าใช้จ่าย · โหลดไปใช้ได้เลย</span>
        <h2 className={styles.title}>ลองก่อนได้เลย — รับโค้ช “มีน” ฟรี</h2>
        <p className={styles.subtitle}>
          โค้ชค้นหา Purpose ที่ช่วยคุณเจอเป้าหมายที่แท้จริงของธุรกิจ ใส่อีเมล
          แล้วดาวน์โหลดไปติดตั้งบน Claude ได้ทันที ฟรี 100%
        </p>
      </div>

      <div className={styles.coachWrap}>
        <Card className={styles.coachCard} style={{ boxShadow: "6px 6px 0 rgba(26,26,46,0.25)" }}>
          <Avatar
            src={meen.image}
            alt={meen.name}
            width={92}
            height={122}
            background={meen.accentColor}
            imageHeight={118}
          />
          <div className={styles.coachBody}>
            <div className={styles.coachNameRow}>
              <h3 className={styles.coachName}>{meen.name}</h3>
              <span className={styles.coachCodename}>MEANING</span>
              <Badge
                background="var(--color-green)"
                style={{ fontSize: "11.5px", fontWeight: 600, padding: "3px 9px" }}
              >
                ฟรี
              </Badge>
            </div>
            <p className={styles.coachRole}>{meen.role}</p>
            <p className={styles.coachSummary}>{meen.cardSummary}</p>
            <div className={styles.tags}>
              {tags.map((tag) => (
                <Badge key={tag} background={meen.accentColor}>
                  {tag}
                </Badge>
              ))}
            </div>
            <button
              type="button"
              className={styles.detailButton}
              onClick={() => onOpenAgent(meen.id)}
            >
              🔍 ดูรายละเอียด · skill · ตัวอย่างงาน
            </button>
          </div>
        </Card>
      </div>

      <LeadForm
        pickedName={meen.name}
        pickedRole={meen.role}
        email={lead.email}
        submitted={lead.submitted}
        submitting={lead.submitting}
        error={lead.error}
        onEmailChange={lead.updateEmail}
        onSubmit={lead.submit}
        onReset={lead.reset}
        onDownload={meen.downloadUrl ? lead.download : undefined}
      />

      {lead.showUpsell ? (
        <UpsellModal
          accepted={lead.upsellAccepted}
          onAccept={lead.acceptUpsell}
          onClose={lead.closeUpsell}
        />
      ) : null}
    </Section>
  );
}
