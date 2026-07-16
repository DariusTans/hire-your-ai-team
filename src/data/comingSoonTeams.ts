import type { ComingSoonTeam } from "../types/team";

export const comingSoonTeams: ComingSoonTeam[] = [
  {
    id: "content",
    icon: "✍️",
    title: "Content Team",
    description:
      "ทีมสร้างคอนเทนต์ครบวงจร ตั้งแต่คิดไอเดีย เขียนบทความ ทำ SEO ไปจนถึงสคริปต์วิดีโอและโพสต์โซเชียล",
    roles: ["นักเขียนบทความ", "SEO Specialist", "Social Media", "Video Scriptwriter"],
    badgeColor: "#FFD23F",
    tagTint: "#FFF3C4",
  },
  {
    id: "sales",
    icon: "🤝",
    title: "Sales Team",
    description: "ทีมขายที่ช่วยหาลูกค้า เขียนอีเมลปิดการขาย ตอบแชท และทำใบเสนอราคาให้อัตโนมัติ",
    roles: ["Lead Hunter", "Email Closer", "Chat Support", "Quote Maker"],
    badgeColor: "#4CC9F0",
    tagTint: "#DFF6FF",
  },
  {
    id: "marketing",
    icon: "📣",
    title: "Marketing Team",
    description:
      "ทีมการตลาดที่วางแผนแคมเปญ ยิงแอด วิเคราะห์ผล และหาแนวทาง growth ให้ธุรกิจโตต่อเนื่อง",
    roles: ["Campaign Planner", "Ads Specialist", "Data Analyst", "Growth Hacker"],
    badgeColor: "#FF7BAC",
    tagTint: "#FFF0F6",
  },
];
