import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Dev-only middleware that mirrors `api/leads.ts` so the lead form works under
 * `vite dev` (Vercel serverless functions don't run here). Uses the same Neon
 * insert and the DATABASE_URL from `.env`.
 */
function leadsDevApi(databaseUrl: string): Plugin {
  return {
    name: 'leads-dev-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/leads', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Allow', 'POST')
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }

        if (!databaseUrl) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: 'DATABASE_URL is not set in .env' }))
          return
        }

        let raw = ''
        for await (const chunk of req) raw += chunk
        let body: Record<string, unknown> | null = null
        try {
          body = JSON.parse(raw)
        } catch {
          body = null
        }

        const email = body?.email
        if (typeof email !== 'string' || !EMAIL_PATTERN.test(email.trim())) {
          res.statusCode = 400
          res.end(JSON.stringify({ error: 'Invalid email' }))
          return
        }

        const agentId = typeof body?.agentId === 'string' ? body.agentId.slice(0, 64) : null
        const upsellAccepted = Boolean(body?.upsellAccepted)
        const source = typeof body?.source === 'string' ? body.source.slice(0, 128) : null

        try {
          const { neon } = await import('@neondatabase/serverless')
          const sql = neon(databaseUrl)
          await sql`
            insert into leads (email, agent_id, upsell_accepted, source)
            values (${email.trim().toLowerCase()}, ${agentId}, ${upsellAccepted}, ${source})
            on conflict (email) do update
              set agent_id = excluded.agent_id,
                  upsell_accepted = leads.upsell_accepted or excluded.upsell_accepted,
                  source = excluded.source,
                  updated_at = now()
          `
          res.statusCode = 200
          res.end(JSON.stringify({ ok: true }))
        } catch (err) {
          console.error('[leads-dev-api] Failed to save lead', err)
          res.statusCode = 500
          res.end(JSON.stringify({ error: 'Failed to save lead' }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), leadsDevApi(env.DATABASE_URL ?? '')],
  }
})
