# Planning — AI Team Hiring Website

> แปลง design prototype (`project/AI Team.dc.html`) เป็นเว็บจริงด้วย **React + TypeScript + Vite** จัดการ package ด้วย **pnpm**
> เอกสารนี้คือ "พิมพ์เขียว" ของโครงสร้างโปรเจกต์ — ยังไม่มีการเขียนโค้ด

---

## 1. ภาพรวมของเว็บ (จากดีไซน์)

Landing page หน้าเดียว (single page) ภาษาไทย สไตล์ **Pixel / Neo-brutalism**
(ขอบดำหนา 3px, hard shadow `6px 6px 0`, ฟอนต์ Pixelify Sans + Kanit, พื้นครีม `#FFF8E7` ลาย dot-grid)

Section ตามลำดับบนหน้า:

| # | Section | จุดเด่น / Interaction |
|---|---------|----------------------|
| 1 | Navbar | sticky top, anchor link ไปแต่ละ section |
| 2 | Hero | headline + badge + ปุ่ม CTA 2 ปุ่ม |
| 3 | Hero Stage | marquee ตัวละคร 8 ตัว เลื่อนวนไม่รู้จบ (duplicate list + CSS animation) |
| 4 | How It Works | การ์ด 3 ขั้นตอน (สีฟ้า/เหลือง/ชมพู) |
| 5 | Team | **tabs 4 ทีม** — Software (มี agent 8 คน), Content / Sales / Marketing (การ์ด "เร็วๆ นี้") · ปุ่มเปิด Agent Detail Modal |
| 6 | Leaderboard | อันดับยอดจ้าง 8 แถว มีเหรียญ 🥇🥈🥉, progress bar, trend badge |
| 7 | Work Showcase | การ์ดหน้าต่าง browser 3 ใบ (พื้นหลังฟ้า) |
| 8 | Free Lead Magnet | การ์ดโค้ช "มีน" ฟรี + **ฟอร์มกรอกอีเมล** (validate → สำเร็จ → เปิด Upsell Modal) |
| 9 | Pricing | 3 แพ็กเกจ (฿0 / ฿590 / ฿1,990) แพ็กเกจกลางเป็นแบบ highlighted |
| 10 | Final CTA | กล่องดำ + รูปทีม + ปุ่มติดตั้ง |
| 11 | Footer | โลโก้ + ลิงก์ |

Overlay 2 ตัว:
- **Agent Detail Modal** — เปิดจากปุ่ม "ติดตั้ง agent นี้" แสดง intro / how (4 ขั้น) / skills (4 ช่อง) / ตัวอย่างผลงาน / changelog · ปิดด้วย ✕, คลิก backdrop, หรือกด `Escape` · agent ฟรี (มีน) ไม่แสดง footer ติดตั้ง
- **Upsell Modal ("มาร์ค")** — เด้งหลัง submit อีเมลสำเร็จ มี 2 สถานะ: เสนอราคา → ยืนยันแล้ว

State ทั้งหมดใน prototype (จะแตกเป็น hook แยกตาม feature):
`activeTeam` · `openAgent` · `leadEmail / leadDone / leadErr` · `showUpsell / upsellDone`

---

## 2. Tech Stack & Dependencies

### Runtime dependencies (น้อยที่สุดเท่าที่จำเป็น)

| Package | เหตุผล |
|---------|--------|
| `react`, `react-dom` | ตัว framework |

> ตั้งใจ **ไม่ใส่** react-router (หน้าเดียว ใช้ anchor scroll), ไม่ใส่ state library (state น้อย ใช้ `useState` ใน custom hook พอ), ไม่ใส่ CSS-in-JS (ใช้ CSS Modules ที่มากับ Vite)

### Dev dependencies

| Package | เหตุผล |
|---------|--------|
| `vite`, `@vitejs/plugin-react` | build tool + fast HMR |
| `typescript` | type safety |
| `@types/react`, `@types/react-dom` | types |
| `eslint`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` | lint มาตรฐาน Vite template |
| `prettier` | format |

### Styling: **CSS Modules + Design Tokens (CSS variables)**

- ดีไซน์นี้มี "ภาษาภาพ" ซ้ำสูงมาก (border 3px, hard shadow, radius 4px, ชุดสี 6 สี) → เหมาะกับ **token กลาง** ใน `:root` แล้วให้ทุก component อ้าง `var(--...)`
- prototype เองก็ใช้ CSS variables อยู่แล้ว (`--accent`, `--radius`, `--shadow`) → แปลงตรงๆ ได้เลย
- ไม่ใช้ Tailwind เพื่อลด dependency และเพราะสไตล์เฉพาะตัวแบบนี้เขียนเป็น class ธรรมดา + token อ่านง่ายกว่า

### Fonts
- Google Fonts: **Pixelify Sans** (heading/ตัวเลข) + **Kanit** (เนื้อหา) — โหลดผ่าน `<link>` ใน `index.html` เหมือน prototype

---

## 3. โครงสร้างโฟลเดอร์

หลักการ: **แยกตาม layer ชัดเจน** → ui (โง่ ใช้ซ้ำได้) / features (ฉลาด มี state) / data (เนื้อหา) / types (สัญญา) — ไล่จากล่างขึ้นบน dependency ชี้ทางเดียว

```
ai-team-hiring-website/
├── planning.md                  ← ไฟล์นี้
├── Readme.md
├── project/                     ← design prototype เดิม (เก็บไว้อ้างอิง ไม่แตะ)
│
├── index.html                   ← Vite entry (โหลดฟอนต์ที่นี่)
├── package.json
├── pnpm-lock.yaml
├── vite.config.ts
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── eslint.config.js
├── .prettierrc
│
├── public/
│   └── favicon.svg
│
└── src/
    ├── main.tsx                 ← ReactDOM entry
    ├── App.tsx                  ← ประกอบ layout + sections ตามลำดับ
    │
    ├── styles/                  ── LAYER: design system ─────────────
    │   ├── tokens.css           ← CSS variables: สี, radius, shadow, font, spacing
    │   ├── global.css           ← reset, body, ::selection, dot-grid bg, smooth scroll
    │   └── animations.css       ← @keyframes floaty, marquee
    │
    ├── types/                   ── LAYER: contracts ─────────────────
    │   ├── agent.ts             ← Agent, AgentSkill, ChangelogEntry, AgentId
    │   ├── team.ts              ← TeamTab ('software'|'content'|'sales'|'marketing'), ComingSoonTeam
    │   ├── leaderboard.ts       ← LeaderboardEntry
    │   └── pricing.ts           ← PricingPlan
    │
    ├── data/                    ── LAYER: content (static, ไม่มี logic) ──
    │   ├── agents.ts            ← ข้อมูล agent 9 คน (8 + มีน) : ชื่อ, role, intro, how, skills, changelog, สีประจำตัว, รูป
    │   ├── heroTeam.ts          ← รายชื่อ + caption สำหรับ marquee
    │   ├── leaderboard.ts       ← 8 แถวอันดับ (hires, bar %, trend)
    │   ├── comingSoonTeams.ts   ← Content / Sales / Marketing (emoji, badge สี, รายชื่อ role)
    │   ├── pricingPlans.ts      ← 3 แพ็กเกจ
    │   ├── howItWorks.ts        ← 3 ขั้นตอน
    │   └── navLinks.ts          ← เมนู navbar
    │
    ├── assets/                  ── รูปตัวละคร (ย้ายจาก project/assets) ──
    │   └── characters/          ← ceo.png, pm.png, designer.png, backend.png,
    │                              frontend.png, brand.png, content.png, web.png
    │
    ├── components/              ── LAYER: UI (presentational, ไม่รู้จัก business) ──
    │   ├── ui/                  ← atom: รับ props แสดงผลอย่างเดียว
    │   │   ├── Button/          ← variant: primary / secondary / dark / ghost
    │   │   ├── Badge/           ← ป้ายเล็ก (tag skill, "ฟรี", "เร็วๆ นี้", trend)
    │   │   ├── Card/            ← กล่องขอบดำ + hard shadow (ฐานของเกือบทุกอย่าง)
    │   │   ├── SectionHeading/  ← "// kicker" + heading + คำโปรย (ใช้ซ้ำทุก section)
    │   │   ├── Avatar/          ← รูปตัวละคร (rect / circle, สีพื้นหลัง)
    │   │   ├── ProgressBar/     ← แถบเปอร์เซ็นต์ใน leaderboard
    │   │   ├── Modal/           ← backdrop + กล่อง + ปิดด้วย Esc/คลิกนอก (ใช้ร่วม 2 modal)
    │   │   └── BrowserFrame/    ← กรอบหน้าต่าง browser (จุด 3 สี) ใน Work Showcase
    │   │
    │   └── layout/              ← โครงหน้า
    │       ├── Navbar/
    │       ├── Footer/
    │       └── Section/         ← wrapper คุม max-width 1180px + padding + id สำหรับ anchor
    │
    ├── features/                ── LAYER: sections + logic (ประกอบ ui + data) ──
    │   ├── hero/
    │   │   ├── Hero.tsx             ← headline + CTA
    │   │   └── HeroMarquee.tsx      ← stage เหลือง + ตัวละครเลื่อนวน (duplicate list)
    │   ├── how-it-works/
    │   │   └── HowItWorks.tsx
    │   ├── team/
    │   │   ├── TeamSection.tsx      ← state: activeTeam + สลับเนื้อหาตาม tab
    │   │   ├── TeamTabs.tsx
    │   │   ├── AgentCard.tsx        ← การ์ด agent 1 ใบ (grid 2 คอลัมน์)
    │   │   └── ComingSoonCard.tsx   ← การ์ดทีมที่ยังไม่เปิด
    │   ├── leaderboard/
    │   │   ├── LeaderboardSection.tsx
    │   │   └── LeaderboardRow.tsx   ← logic เหรียญ/สี bar อยู่ที่นี่ (rank 1-3 = 🥇🥈🥉, bar แดง)
    │   ├── showcase/
    │   │   └── WorkShowcase.tsx
    │   ├── lead-magnet/
    │   │   ├── LeadMagnetSection.tsx ← การ์ดมีน + ฟอร์ม
    │   │   ├── LeadForm.tsx          ← 2 สถานะ: ฟอร์ม / สำเร็จ
    │   │   ├── UpsellModal.tsx       ← 2 สถานะ: เสนอ / ยืนยัน
    │   │   └── useLeadCapture.ts     ← hook: email, validate, done, error, upsell flow
    │   ├── agent-detail/
    │   │   ├── AgentDetailModal.tsx  ← header สีประจำตัว + body (intro/how/skills/shots/changelog)
    │   │   └── useAgentModal.ts      ← hook: openAgent id, open/close
    │   ├── pricing/
    │   │   ├── PricingSection.tsx
    │   │   └── PricingCard.tsx       ← รองรับ variant highlighted (ทีมเต็มวง)
    │   └── cta/
    │       └── FinalCta.tsx
    │
    └── lib/                     ── LAYER: utilities กลาง ──
        └── validators.ts        ← isValidEmail (regex เดียวกับ prototype)
```

### กติกา dependency ระหว่าง layer (ชี้ลงทางเดียว)

```
App.tsx
  └─> features/*        (รู้จัก data + types + components)
        ├─> components/ (ui + layout — ไม่ import features/data เด็ดขาด)
        ├─> data/       (import types อย่างเดียว)
        ├─> types/      (ไม่ import อะไรเลย)
        └─> lib/        (pure functions)
```

- **`components/ui`** = โง่โดยตั้งใจ: รับ props → render ไม่มี useState (ยกเว้น Modal ที่จัดการ Esc/focus)
- **`features`** = เจ้าของ state และการประกอบ: 1 โฟลเดอร์ = 1 section บนหน้า → หา section ไหนแก้ที่ไหนได้ทันที
- **`data`** = เนื้อหาล้วน แก้ข้อความ/ราคา/อันดับได้โดยไม่แตะ component เลย (อนาคตเปลี่ยนเป็น fetch จาก API ได้โดย component ไม่ต้องแก้ เพราะ shape ล็อกไว้ที่ `types/`)

---

## 4. Design Tokens (จาก prototype → `styles/tokens.css`)

| Token | ค่า | ใช้กับ |
|-------|-----|--------|
| `--color-bg` | `#FFF8E7` | พื้นหลังครีม |
| `--color-ink` | `#1A1A2E` | ตัวหนังสือ / เส้นขอบ |
| `--color-accent` | `#FF5A5F` | แดงหลัก (CTA, kicker) |
| `--color-accent-2` | `#4CC9F0` | ฟ้า (showcase bg, tab) |
| `--color-yellow` | `#FFD23F` | เหลือง (stage, highlight) |
| `--color-green` | `#06D6A0` | เขียว |
| `--color-purple` | `#B57BFF` | ม่วง (lead magnet bg) |
| `--color-pink` | `#FF7BAC` | ชมพู |
| `--color-text-muted` | `#3A3A52` / `#6A6A82` | คำโปรย / caption |
| `--radius` | `4px` | มุมทุกกล่อง |
| `--border` | `3px solid var(--color-ink)` | ขอบหนา signature |
| `--shadow` | `6px 6px 0 #1A1A2E` | hard shadow ใหญ่ |
| `--shadow-sm` | `4px 4px 0 #1A1A2E` | hard shadow เล็ก |
| `--font-display` | `'Pixelify Sans','Kanit',sans-serif` | heading, ตัวเลข |
| `--font-body` | `'Kanit',system-ui,sans-serif` | เนื้อหา (weight 300 เป็นหลัก) |
| `--container` | `1180px` | ความกว้าง section |

---

## 5. Responsive (prototype เป็น desktop-only — ต้องออกแบบเพิ่ม)

| Breakpoint | การปรับ |
|------------|---------|
| `< 1024px` | Team grid 2 → 1 คอลัมน์ · Pricing / How-it-works 3 → 1 |
| `< 768px` | Navbar ยุบเป็น hamburger (หรือซ่อนลิงก์เหลือปุ่ม CTA) · hero h1 ลดขนาด · Work Showcase 3 → 1 · Leaderboard row จัด layout ใหม่ · modal เต็มจอมากขึ้น |

---

## 6. สิ่งที่ต่างจาก prototype (การตัดสินใจ)

1. **image-slot / support.js ไม่พอร์ต** — เป็นเครื่องมือ drag-drop ของ design tool → ช่องที่เป็น slot (Work Showcase, ตัวอย่างผลงานใน modal, รูปมาร์ค) จะใช้ **placeholder component** ธรรมดา รอใส่รูปจริงภายหลัง
2. **Inline style ทั้งหมด → CSS Modules + tokens** — ตาม Readme: match ผลลัพธ์ทางสายตา ไม่ copy โครงสร้างภายใน
3. **Theme props ของ design tool** (`accent`, `cornerRadius`, `hardShadows` ปรับได้จาก editor) → fix เป็นค่า default ใน tokens (ถ้าอยากได้ theme switcher ค่อยเพิ่มทีหลัง เพราะ token รองรับอยู่แล้ว)
4. **ฟอร์มอีเมล** — ตอนนี้ mock สำเร็จฝั่ง client เหมือน prototype · เผื่อจุดต่อ backend ไว้ใน `useLeadCapture` (ฟังก์ชัน submit แยกเดี่ยว สลับเป็น fetch ได้)
5. **Accessibility เพิ่มจาก prototype** — modal มี focus trap + `aria-modal`, marquee หยุดเมื่อ `prefers-reduced-motion`, tab ใช้ `role="tablist"`

---

## 7. ลำดับการลงมือ (เมื่อเริ่มเขียนโค้ด)

1. **Scaffold** — `pnpm create vite` (react-ts) + ตั้งค่า eslint/prettier + โครงโฟลเดอร์
2. **Foundation** — tokens.css, global.css, ฟอนต์, ย้ายรูป assets
3. **UI kit** — Card, Button, Badge, SectionHeading, Avatar, Modal (ตัวที่ทุก section ใช้)
4. **Layout** — Navbar, Section, Footer → หน้าเปล่าที่ scroll ได้
5. **Sections แบบ static ก่อน** — Hero → HowItWorks → Pricing → FinalCta → Showcase
6. **Sections ที่มี logic** — HeroMarquee → Team (tabs) → Leaderboard
7. **Interactive flows** — AgentDetailModal → LeadForm + UpsellModal
8. **Polish** — responsive, reduced-motion, ตรวจ pixel เทียบ prototype
