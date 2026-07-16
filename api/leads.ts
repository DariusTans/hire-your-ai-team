import type { VercelRequest, VercelResponse } from "@vercel/node";
import { neon } from "@neondatabase/serverless";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(value: unknown): value is string {
  return typeof value === "string" && EMAIL_PATTERN.test(value.trim());
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return res.status(500).json({ error: "Database is not configured" });
  }

  const body = typeof req.body === "string" ? safeParse(req.body) : req.body;
  const email = body?.email;
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: "Invalid email" });
  }

  const agentId = typeof body?.agentId === "string" ? body.agentId.slice(0, 64) : null;
  const upsellAccepted = Boolean(body?.upsellAccepted);
  const source = typeof body?.source === "string" ? body.source.slice(0, 128) : null;

  try {
    const sql = neon(databaseUrl);
    await sql`
      insert into leads (email, agent_id, upsell_accepted, source)
      values (${email.trim().toLowerCase()}, ${agentId}, ${upsellAccepted}, ${source})
      on conflict (email) do update
        set agent_id = excluded.agent_id,
            upsell_accepted = leads.upsell_accepted or excluded.upsell_accepted,
            source = excluded.source,
            updated_at = now()
    `;
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Failed to save lead", err);
    return res.status(500).json({ error: "Failed to save lead" });
  }
}

function safeParse(value: string): Record<string, unknown> | null {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}
