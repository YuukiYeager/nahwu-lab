// Optional Cloudflare Worker AI entrypoint for free-text Arabic I'rab analysis (/api/irab)
// Static assets continue to be served seamlessly from ./dist via Wrangler Assets.
// Bind Workers AI ("ai": { "binding": "AI" }) in wrangler.jsonc to enable AI mode.

interface Env {
  AI?: {
    run: (model: string, input: Record<string, unknown>) => Promise<unknown>;
  };
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/irab') {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          },
        });
      }

      if (request.method !== 'POST') {
        return Response.json({ error: 'Method not allowed' }, { status: 405 });
      }

      if (!env.AI) {
        return Response.json(
          { error: 'Workers AI binding not configured; using client-side rule parser.' },
          { status: 501 }
        );
      }

      try {
        const body = (await request.json()) as { text?: string };
        const text = (body.text ?? '').trim().slice(0, 300);
        if (!text) {
          return Response.json({ error: 'Teks Arab kosong' }, { status: 400 });
        }

        const result = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
          messages: [
            {
              role: 'system',
              content:
                'Anda adalah ahli Ilmu Nahwu klasik (mazhab Bashrah/Audah al-Masalik). Beri harakat lengkap pada kalimat Arab lalu jelaskan I’rab ringkas tiap kata dalam bahasa Indonesia yang jelas.',
            },
            {
              role: 'user',
              content: `Beri harakat dan bedah I’rab kalimat ini:\n${text}`,
            },
          ],
        });

        return Response.json({ ok: true, result });
      } catch {
        return Response.json({ error: 'AI inference failed' }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
