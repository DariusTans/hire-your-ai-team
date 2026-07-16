import type { PricingPlan } from "../types/pricing";

export const pricingPlans: PricingPlan[] = [
  {
    id: "trial",
    title: "ทดลอง",
    description: "ลองจับทีมดูก่อนตัดสินใจ",
    price: "฿0",
    priceSuffix: "/ เดือน",
    ctaLabel: "เริ่มใช้ฟรี",
    features: ["ใช้ได้ 1 agent (อะตอม)", "งานพื้นฐานไม่จำกัด", "ซัปพอร์ตผ่านชุมชน"],
  },
  {
    id: "full-team",
    title: "ทีมเต็มวง",
    description: "ได้ครบทั้ง 5 agent ทำงานจริง",
    price: "฿590",
    priceSuffix: "/ เดือน",
    ctaLabel: "ติดตั้งทั้งทีม",
    features: [
      "ครบทั้ง 5 agent",
      "งานไม่จำกัด ทำงานประสานกัน",
      "เชื่อมกับ Claude ของคุณ",
      "ซัปพอร์ตทางอีเมล",
    ],
    highlighted: true,
    badge: "★ ยอดนิยม",
  },
  {
    id: "studio",
    title: "สตูดิโอ",
    description: "สำหรับทีมที่ต้องการมากกว่านั้น",
    price: "฿1,990",
    priceSuffix: "/ เดือน",
    ctaLabel: "ติดต่อทีมงาน",
    features: [
      "ทุกอย่างในแพ็กเกจทีมเต็มวง",
      "สร้าง agent เฉพาะทางเพิ่มได้",
      "ทีมช่วยเซ็ตอัพให้",
      "ซัปพอร์ตแบบ priority",
    ],
  },
];
