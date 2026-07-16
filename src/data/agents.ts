import ceoImg from "../assets/characters/ceo.png";
import pmImg from "../assets/characters/pm.png";
import designerImg from "../assets/characters/designer.png";
import backendImg from "../assets/characters/backend.png";
import frontendImg from "../assets/characters/frontend.png";
import brandImg from "../assets/characters/brand.png";
import contentImg from "../assets/characters/content.png";
import webImg from "../assets/characters/web.png";
import purposeQuestion from "../assets/purpose/question.png";
import purposeDashboard from "../assets/purpose/dashboard.png";
import purposeAllSkill from "../assets/purpose/all skill.png";
import type { Agent } from "../types/agent";

export const agents: Record<Agent["id"], Agent> = {
  meen: {
    id: "meen",
    name: "มีน",
    role: "โค้ชค้นหา Purpose",
    image: brandImg,
    accentColor: "#FFD23F",
    version: "v1.0",
    released: "เปิดให้โหลดฟรี 15 ก.ค. 2026",
    cardSummary:
      "ช่วยคุณขุดหาเป้าหมายและ “ทำไม” ที่แท้จริงเบื้องหลังธุรกิจ ผ่านคำถามทีละขั้นจนได้ purpose statement ที่ชัดและใช้ได้จริง",
    intro:
      "โค้ชที่ช่วยคุณขุดหา “ทำไม” และเป้าหมายที่แท้จริงเบื้องหลังธุรกิจ ผ่านคำถามทีละขั้น จนได้ purpose statement ที่ชัดและใช้สื่อสารกับทีมและลูกค้าได้จริง",
    how: [
      "ถามคำถามเจาะลึกเพื่อดึงแรงบันดาลใจและคุณค่าของคุณออกมา",
      "จับแพตเทิร์นจากคำตอบเพื่อหาแก่นที่แท้จริง",
      "เรียบเรียงเป็น purpose statement ที่กระชับและทรงพลัง",
      "แนะวิธีนำ purpose ไปใช้กับแบรนด์และการตัดสินใจประจำวัน",
    ],
    skills: [
      { title: "ค้นหา Why", description: "ตั้งคำถามจนเจอเหตุผลที่แท้จริงเบื้องหลังสิ่งที่คุณทำ" },
      { title: "Purpose statement", description: "สรุปเป้าหมายเป็นประโยคเดียวที่ชัดและจำง่าย" },
      { title: "เล่าเรื่องแบรนด์", description: "เปลี่ยน purpose เป็นเรื่องเล่าที่คนอยากฟัง" },
      { title: "ค่านิยมหลัก", description: "ระบุค่านิยมที่จะเป็นเข็มทิศให้ธุรกิจ" },
    ],
    changelog: [{ version: "v1.0", description: "เวอร์ชันแรก แจกฟรีสำหรับทุกคน" }],
    workSamples: [
      { id: "detail-meen-1", placeholder: "ลากบทสนทนาค้นหา purpose มาวาง", screenshot: purposeQuestion },
      { id: "detail-meen-2", placeholder: "ลาก purpose statement มาวาง", screenshot: purposeDashboard },
      { id: "detail-meen-3", placeholder: "ลาก brand story มาวาง", screenshot: purposeAllSkill },
    ],
    isFreeLead: true,
    downloadUrl: "/downloads/how-to-find-your-purpose.zip",
  },
  atom: {
    id: "atom",
    name: "อะตอม",
    role: "หัวหน้าทีม / Orchestrator",
    image: ceoImg,
    accentColor: "#FFD23F",
    version: "v3.1",
    released: "อัปเดตล่าสุด 2 ก.ค. 2026",
    cardSummary:
      "รับโจทย์จากคุณ แตกเป็นแผนงาน แล้วสั่งการทีมที่เหลือให้ลงมือ พร้อมสรุปความคืบหน้าให้ฟัง",
    intro:
      "หัวหน้าทีมที่รับโจทย์จากคุณ แตกเป็นแผนงาน แล้วสั่งการทีมที่เหลือให้ลงมือ พร้อมสรุปความคืบหน้าให้ฟังทุกขั้นตอน เหมือนมี lead จริงคอยดูภาพรวมให้",
    how: [
      "รับโจทย์และถามกลับจนเข้าใจเป้าหมายจริง",
      "แตกงานใหญ่เป็นแผนเป็นขั้นตอนที่ทำได้จริง",
      "มอบหมายงานให้ agent ที่เหมาะสมและคุมคิวงาน",
      "รวบรวมผลลัพธ์ ตรวจคุณภาพ แล้วสรุปให้คุณอนุมัติ",
    ],
    skills: [
      { title: "วางแผนงาน", description: "แตกโจทย์ใหญ่เป็น task ย่อยพร้อมลำดับความสำคัญ" },
      { title: "สั่งการทีม", description: "จ่ายงานให้ agent ที่เหมาะสมและติดตามสถานะ" },
      { title: "สรุปผลลัพธ์", description: "รายงานความคืบหน้าเป็นภาษาคนเข้าใจง่าย" },
      { title: "ตัดสินใจ", description: "เลือกทางที่คุ้มที่สุดเมื่อเจอทางแยก" },
    ],
    changelog: [
      { version: "v3.1", description: "ปรับการวางแผนให้ละเอียดขึ้น รองรับหลายโปรเจกต์พร้อมกัน" },
      { version: "v3.0", description: "เพิ่มการสรุปความคืบหน้าแบบเรียลไทม์" },
      { version: "v2.6", description: "เชื่อมกับทุก agent ในทีมได้ในคำสั่งเดียว" },
    ],
    workSamples: [
      { id: "detail-atom-1", placeholder: "ลาก roadmap มาวาง" },
      { id: "detail-atom-2", placeholder: "ลาก task board มาวาง" },
      { id: "detail-atom-3", placeholder: "ลากรายงานสรุปมาวาง" },
    ],
  },
  prae: {
    id: "prae",
    name: "แพร",
    role: "โปรเจกต์เมเนเจอร์",
    image: pmImg,
    accentColor: "#4CC9F0",
    version: "v2.4",
    released: "อัปเดตล่าสุด 28 มิ.ย. 2026",
    cardSummary: "วางไทม์ไลน์ จัดลำดับงาน เขียน spec ให้ชัด แล้วคอยติดตามให้ทุกอย่างเดินตามแผน",
    intro:
      "โปรเจกต์เมเนเจอร์ที่วางไทม์ไลน์ จัดลำดับงาน เขียน spec ให้ชัด แล้วคอยติดตามให้ทุกอย่างเดินตามแผน",
    how: [
      "เก็บ requirement แล้วเปลี่ยนเป็น spec/PRD ที่อ่านเข้าใจ",
      "วางไทม์ไลน์และ milestone ที่เป็นจริง",
      "จัดลำดับงานตามผลกระทบและความเร่งด่วน",
      "ติดตามความคืบหน้าและเตือนเมื่อมีความเสี่ยง",
    ],
    skills: [
      { title: "ไทม์ไลน์", description: "วางแผนเวลาและ milestone ให้ทั้งทีมเห็นตรงกัน" },
      { title: "เขียน spec / PRD", description: "เปลี่ยนไอเดียเป็นเอกสารที่ทีมโค้ดทำต่อได้ทันที" },
      { title: "จัดลำดับงาน", description: "เลือกทำสิ่งที่สำคัญที่สุดก่อนเสมอ" },
      { title: "ติดตามความเสี่ยง", description: "เห็นปัญหาก่อนที่มันจะบานปลาย" },
    ],
    changelog: [
      { version: "v2.4", description: "เพิ่มมุมมอง timeline และแจ้งเตือนงานเลยกำหนด" },
      { version: "v2.2", description: "สร้าง PRD จากบทสนทนาได้อัตโนมัติ" },
      { version: "v2.0", description: "รองรับการจัดลำดับงานแบบ priority matrix" },
    ],
    workSamples: [
      { id: "detail-prae-1", placeholder: "ลากเอกสาร PRD มาวาง" },
      { id: "detail-prae-2", placeholder: "ลาก timeline มาวาง" },
      { id: "detail-prae-3", placeholder: "ลาก task list มาวาง" },
    ],
  },
  mint: {
    id: "mint",
    name: "มิ้นท์",
    role: "โปรดักต์ดีไซเนอร์",
    image: designerImg,
    accentColor: "#FF7BAC",
    version: "v2.8",
    released: "อัปเดตล่าสุด 5 ก.ค. 2026",
    cardSummary: "ออกแบบ UI/UX ทำ flow และ prototype ให้หน้าตาสวยและใช้งานง่าย ก่อนส่งต่อให้ทีมโค้ด",
    intro: "ออกแบบ UI/UX ทำ flow และ prototype ให้หน้าตาสวยและใช้งานง่าย ก่อนส่งต่อให้ทีมโค้ด",
    how: [
      "เข้าใจผู้ใช้และโจทย์ก่อนลงมือออกแบบ",
      "ร่าง flow และ wireframe ให้เห็นภาพรวม",
      "ออกแบบ UI ตาม design system ให้สม่ำเสมอ",
      "ทำ prototype ที่กดลองได้จริงก่อนส่งต่อ",
    ],
    skills: [
      { title: "UI / UX", description: "ออกแบบหน้าจอให้สวยและใช้งานลื่น" },
      { title: "Wireframe", description: "ร่างโครงหน้าเพื่อทดสอบไอเดียเร็วๆ" },
      { title: "Prototype", description: "ทำต้นแบบกดได้จริงเพื่อทดสอบ flow" },
      { title: "Design system", description: "วางระบบสี ฟอนต์ และ component ให้ทั้งทีมใช้ร่วมกัน" },
    ],
    changelog: [
      { version: "v2.8", description: "สร้าง prototype แบบ interactive ได้จากคำสั่งเดียว" },
      { version: "v2.5", description: "เพิ่มไลบรารี component สำเร็จรูป" },
      { version: "v2.2", description: "รองรับการทำ design system อัตโนมัติ" },
    ],
    workSamples: [
      { id: "detail-mint-1", placeholder: "ลากหน้า Landing มาวาง" },
      { id: "detail-mint-2", placeholder: "ลาก design system มาวาง" },
      { id: "detail-mint-3", placeholder: "ลาก prototype flow มาวาง" },
    ],
  },
  bank: {
    id: "bank",
    name: "แบงค์",
    role: "แบ็กเอนด์เอนจิเนียร์",
    image: backendImg,
    accentColor: "#06D6A0",
    version: "v3.0",
    released: "อัปเดตล่าสุด 1 ก.ค. 2026",
    cardSummary: "สร้าง API ออกแบบฐานข้อมูล ทำระบบ auth และเชื่อมต่อ service ต่างๆ ให้หลังบ้านแน่นหนา",
    intro: "สร้าง API ออกแบบฐานข้อมูล ทำระบบ auth และเชื่อมต่อ service ต่างๆ ให้หลังบ้านแน่นหนา",
    how: [
      "ออกแบบโครงสร้างข้อมูลและ API ให้รองรับการโต",
      "เขียน endpoint พร้อมทดสอบและเอกสารประกอบ",
      "วางระบบ auth และความปลอดภัยให้รัดกุม",
      "deploy ขึ้น production และดูแลให้เสถียร",
    ],
    skills: [
      { title: "API", description: "ออกแบบและสร้าง REST/GraphQL ที่ใช้งานได้จริง" },
      { title: "ฐานข้อมูล", description: "ออกแบบ schema และ query ให้เร็วและถูกต้อง" },
      { title: "Auth & Security", description: "ระบบล็อกอินและสิทธิ์ที่ปลอดภัย" },
      { title: "Deploy", description: "นำระบบขึ้นใช้งานจริงและดูแลต่อเนื่อง" },
    ],
    changelog: [
      { version: "v3.0", description: "รองรับ GraphQL และ auto-generate เอกสาร API" },
      { version: "v2.7", description: "เพิ่มเทมเพลตระบบ auth สำเร็จรูป" },
      { version: "v2.4", description: "เชื่อมต่อ third-party service ได้หลากหลายขึ้น" },
    ],
    workSamples: [
      { id: "detail-bank-1", placeholder: "ลากเอกสาร API มาวาง" },
      { id: "detail-bank-2", placeholder: "ลาก database schema มาวาง" },
      { id: "detail-bank-3", placeholder: "ลากหน้าจอ deploy มาวาง" },
    ],
  },
  frame: {
    id: "frame",
    name: "เฟรม",
    role: "ฟรอนต์เอนด์เอนจิเนียร์",
    image: frontendImg,
    accentColor: "#B57BFF",
    version: "v3.2",
    released: "อัปเดตล่าสุด 8 ก.ค. 2026",
    cardSummary:
      "เปลี่ยนดีไซน์เป็นหน้าเว็บจริง responsive ทุกจอ เชื่อม API และใส่ลูกเล่น animation ให้ลื่นไหล",
    intro:
      "เปลี่ยนดีไซน์เป็นหน้าเว็บจริง responsive ทุกจอ เชื่อม API และใส่ลูกเล่น animation ให้ลื่นไหล",
    how: [
      "แปลงดีไซน์เป็น component ที่นำกลับมาใช้ซ้ำได้",
      "ทำให้ responsive สวยตั้งแต่มือถือถึงจอใหญ่",
      "เชื่อม API ให้ข้อมูลไหลลื่นแบบเรียลไทม์",
      "ใส่ animation และปรับความเร็วให้ใช้งานสนุก",
    ],
    skills: [
      { title: "React / เว็บ", description: "สร้างหน้าเว็บด้วย component ที่เป็นระเบียบ" },
      { title: "Responsive", description: "จัดหน้าให้สวยทุกขนาดหน้าจอ" },
      { title: "เชื่อม API", description: "ดึงและส่งข้อมูลกับหลังบ้านได้ครบ" },
      { title: "Animation", description: "ใส่ลูกเล่นเคลื่อนไหวให้ลื่นไหล" },
    ],
    changelog: [
      { version: "v3.2", description: "ปรับ performance และรองรับ animation ที่ซับซ้อนขึ้น" },
      { version: "v3.0", description: "สร้าง component จากดีไซน์ได้อัตโนมัติ" },
      { version: "v2.6", description: "เพิ่มการเชื่อม API แบบเรียลไทม์" },
    ],
    workSamples: [
      { id: "detail-frame-1", placeholder: "ลากหน้าเว็บมาวาง" },
      { id: "detail-frame-2", placeholder: "ลากหน้าจอมือถือมาวาง" },
      { id: "detail-frame-3", placeholder: "ลาก component มาวาง" },
    ],
  },
  proud: {
    id: "proud",
    name: "พราว",
    role: "Personal Brand Consultant",
    image: brandImg,
    accentColor: "#B57BFF",
    version: "v1.5",
    released: "อัปเดตล่าสุด 20 มิ.ย. 2026",
    cardSummary:
      "วางกลยุทธ์ภาพลักษณ์ส่วนตัว ปั้นโปรไฟล์ให้โดดเด่น จัดโทนเสียงและคอนเทนต์ให้แบรนด์คุณน่าจดจำ",
    intro:
      "วางกลยุทธ์ภาพลักษณ์ส่วนตัว ปั้นโปรไฟล์ให้โดดเด่น จัดโทนเสียงและคอนเทนต์ให้แบรนด์คุณน่าจดจำ",
    how: [
      "วิเคราะห์จุดแข็งและกลุ่มเป้าหมายของคุณ",
      "วางกลยุทธ์และตำแหน่งของแบรนด์ให้ชัด",
      "ออกแบบโทนเสียงและภาพลักษณ์ให้สม่ำเสมอ",
      "วางแผนคอนเทนต์ให้แบรนด์เติบโตต่อเนื่อง",
    ],
    skills: [
      { title: "กลยุทธ์แบรนด์", description: "วางตำแหน่งและจุดต่างให้แบรนด์คุณ" },
      { title: "ปั้นโปรไฟล์", description: "จัดโปรไฟล์ทุกแพลตฟอร์มให้ดูโปร" },
      { title: "วางโทนเสียง", description: "กำหนดสไตล์การสื่อสารให้เป็นตัวคุณ" },
      { title: "คอนเทนต์แพลน", description: "วางปฏิทินคอนเทนต์ที่ทำตามได้จริง" },
    ],
    changelog: [
      { version: "v1.5", description: "เพิ่มการวางแผนคอนเทนต์รายเดือน" },
      { version: "v1.3", description: "สร้าง brand guideline สรุปให้อ่านง่าย" },
      { version: "v1.0", description: "เปิดตัวระบบวิเคราะห์ personal brand" },
    ],
    workSamples: [
      { id: "detail-proud-1", placeholder: "ลาก brand board มาวาง" },
      { id: "detail-proud-2", placeholder: "ลากโปรไฟล์มาวาง" },
      { id: "detail-proud-3", placeholder: "ลาก content plan มาวาง" },
    ],
  },
  frank: {
    id: "frank",
    name: "แฟรงค์",
    role: "Content Creator",
    image: contentImg,
    accentColor: "#FF7BAC",
    version: "v1.8",
    released: "อัปเดตล่าสุด 25 มิ.ย. 2026",
    cardSummary:
      "คิดไอเดีย เขียนสคริปต์ ถ่ายทำและตัดต่อคอนเทนต์ ทั้งวิดีโอสั้นและโพสต์โซเชียลให้ปังทุกแพลตฟอร์ม",
    intro:
      "คิดไอเดีย เขียนสคริปต์ ถ่ายทำและตัดต่อคอนเทนต์ ทั้งวิดีโอสั้นและโพสต์โซเชียลให้ปังทุกแพลตฟอร์ม",
    how: [
      "คิดไอเดียคอนเทนต์จากเทรนด์และกลุ่มเป้าหมาย",
      "เขียนสคริปต์และ hook ที่ดึงคนดูตั้งแต่วินาทีแรก",
      "จัดองค์ประกอบภาพและวางแผนการตัดต่อ",
      "ปรับให้เข้ากับแต่ละแพลตฟอร์มโซเชียล",
    ],
    skills: [
      { title: "เขียนสคริปต์", description: "สคริปต์ที่มี hook และเล่าเรื่องลื่น" },
      { title: "วิดีโอสั้น", description: "วางคอนเทนต์ Reels/TikTok ให้ปัง" },
      { title: "โซเชียล", description: "ปรับโพสต์ให้เหมาะทุกแพลตฟอร์ม" },
      { title: "คิดไอเดีย", description: "หามุมใหม่ๆ จากเทรนด์ปัจจุบัน" },
    ],
    changelog: [
      { version: "v1.8", description: "เพิ่มการปรับคอนเทนต์ให้เข้ากับแต่ละแพลตฟอร์ม" },
      { version: "v1.5", description: "สร้าง hook และ caption อัตโนมัติ" },
      { version: "v1.2", description: "รองรับการวางสตอรีบอร์ดวิดีโอสั้น" },
    ],
    workSamples: [
      { id: "detail-frank-1", placeholder: "ลากสคริปต์มาวาง" },
      { id: "detail-frank-2", placeholder: "ลากวิดีโอมาวาง" },
      { id: "detail-frank-3", placeholder: "ลากฟีดโซเชียลมาวาง" },
    ],
  },
  pix: {
    id: "pix",
    name: "พิกซ์",
    role: "Web Designer",
    image: webImg,
    accentColor: "#06D6A0",
    version: "v2.1",
    released: "อัปเดตล่าสุด 30 มิ.ย. 2026",
    cardSummary:
      "ออกแบบเว็บไซต์ครบจบในที่เดียว ตั้งแต่ layout สไตล์ ไปจนถึงงาน responsive สวยลงตัวทุกหน้าจอ",
    intro:
      "ออกแบบเว็บไซต์ครบจบในที่เดียว ตั้งแต่ layout สไตล์ ไปจนถึงงาน responsive สวยลงตัวทุกหน้าจอ",
    how: [
      "เข้าใจเป้าหมายเว็บและกลุ่มผู้ใช้",
      "วาง layout และลำดับการเล่าเรื่องบนหน้า",
      "จัดสไตล์ สี และฟอนต์ให้เป็นเอกลักษณ์",
      "ปรับ responsive ให้สวยครบทุกอุปกรณ์",
    ],
    skills: [
      { title: "เว็บดีไซน์", description: "ออกแบบหน้าเว็บที่สวยและสื่อสารชัด" },
      { title: "Layout", description: "จัดวางองค์ประกอบให้อ่านง่ายเป็นระบบ" },
      { title: "Responsive", description: "ปรับหน้าให้ลงตัวทุกขนาดจอ" },
      { title: "สไตล์กราฟิก", description: "วางโทนสีและภาพให้เข้ากับแบรนด์" },
    ],
    changelog: [
      { version: "v2.1", description: "เพิ่มเทมเพลต layout สำเร็จรูปหลายสไตล์" },
      { version: "v1.9", description: "ปรับงาน responsive ให้ละเอียดขึ้น" },
      { version: "v1.6", description: "รองรับการวางสไตล์กราฟิกจากแบรนด์" },
    ],
    workSamples: [
      { id: "detail-pix-1", placeholder: "ลากเว็บ desktop มาวาง" },
      { id: "detail-pix-2", placeholder: "ลากเว็บมือถือมาวาง" },
      { id: "detail-pix-3", placeholder: "ลาก style guide มาวาง" },
    ],
  },
};

/** Display order for the "software team" grid (excludes the free-lead agent). */
export const softwareTeamOrder: Agent["id"][] = [
  "atom",
  "prae",
  "mint",
  "bank",
  "frame",
  "proud",
  "frank",
  "pix",
];
