import { agents } from "./agents";
import designScreenshot from "../assets/screenshot/design-screenshot.png";
import frontendScreenshot from "../assets/screenshot/frontend-screenshot.png";
import apiScreenshot from "../assets/screenshot/api-screenshot.png";
import type { WorkShowcaseItem } from "../types/content";

const raw: Omit<WorkShowcaseItem, "agentName" | "agentImage">[] = [
  {
    agentId: "mint",
    avatarBg: "#FF7BAC",
    placeholder: "ลากรูปงานดีไซน์มาวาง",
    screenshot: designScreenshot,
    captionDetail: "หน้า Landing + Design system",
  },
  {
    agentId: "frame",
    avatarBg: "#B57BFF",
    placeholder: "ลากรูปหน้าเว็บมาวาง",
    screenshot: frontendScreenshot,
    captionDetail: "หน้าเว็บ React ที่ใช้งานได้จริง",
  },
  {
    agentId: "bank",
    avatarBg: "#06D6A0",
    placeholder: "ลากรูปโค้ด / API มาวาง",
    screenshot: apiScreenshot,
    captionDetail: "API + ฐานข้อมูลหลังบ้าน",
  },
];

export const workShowcase: WorkShowcaseItem[] = raw.map((item) => ({
  ...item,
  agentName: agents[item.agentId].name,
  agentImage: agents[item.agentId].image,
}));
