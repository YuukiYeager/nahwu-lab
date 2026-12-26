// Optional Cloudflare Worker entrypoint for:
//   - /api/irab       (Workers AI I'rab & Socratic Ustadh mode)
//   - /api/transcribe (Workers AI Whisper Arabic speech-to-text)
//   - /api/sync       (Workers KV optional cross-device progress sync)
//
// Static assets continue to be served seamlessly from ./dist via Wrangler Assets.
// Optional bindings in wrangler.jsonc:
//   "ai": { "binding": "AI" }
//   "kv_namespaces": [{ "binding": "SYNC_KV", "id": "<your-kv-id>" }]

interface Env {
  AI?: {
    run: (model: string, input: Record<string, unknown>) => Promise<unknown>;
  };
  SYNC_KV?: {
    get: (key: string) => Promise<string | null>;
    put: (key: string, value: string, opts?: { expirationTtl?: number }) => Promise<void>;
  };
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const SYNC_CODE_RE = /^[A-Z0-9-]{6,24}$/;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS' && url.pathname.startsWith('/api/')) {
      return new Response(null, { headers: CORS_HEADERS });
    }

    // 1. Free-text I'rab & Socratic Ustadh Tutor
    if (url.pathname === '/api/irab') {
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
        const body = (await request.json()) as {
          text?: string;
          mode?: 'irab' | 'socratic';
          step?: number;
          userReply?: string;
        };
        const text = (body.text ?? '').trim().slice(0, 350);
        if (!text) return Response.json({ error: 'Teks Arab kosong' }, { status: 400 });

        const isSocratic = body.mode === 'socratic';
        const systemPrompt = isSocratic
          ? 'Anda adalah Ustadh Ilmu Nahwu Sokratik yang merujuk kitab Al-Ajurrumiyyah, Audah al-Masalik, Al-Inshaf, dan Mughni al-Labib. Jangan langsung memberi seluruh jawaban! Beri apresiasi singkat atas jawaban santri, koreksi jika keliru dengan rujukan kaidah, lalu ajukan SATU pertanyaan penuntun berikutnya dalam bahasa Indonesia yang ramah.'
          : 'Anda adalah ahli Ilmu Nahwu klasik (mazhab Bashrah/Audah al-Masalik). Beri harakat lengkap pada kalimat Arab lalu jelaskan I’rab ringkas tiap kata dalam bahasa Indonesia yang jelas.';

        const userPrompt = isSocratic
          ? `Kalimat Arab: ${text}\nTahap: ${body.step ?? 1}\nJawaban santri: ${(body.userReply ?? 'Mulai bimbingan').slice(0, 200)}`
          : `Beri harakat dan bedah I’rab kalimat ini:\n${text}`;

        const result = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
        });
        return Response.json({ ok: true, result }, { headers: CORS_HEADERS });
      } catch {
        return Response.json({ error: 'AI inference failed' }, { status: 500 });
      }
    }

    // 2. Whisper Speech-to-Text (Arabic)
    if (url.pathname === '/api/transcribe') {
      if (request.method !== 'POST') {
        return Response.json({ error: 'Method not allowed' }, { status: 405 });
      }
      if (!env.AI) {
        return Response.json(
          { error: 'Workers AI binding not configured.' },
          { status: 501 }
        );
      }
      try {
        const audioBytes = new Uint8Array(await request.arrayBuffer());
        if (audioBytes.length === 0 || audioBytes.length > 5 * 1024 * 1024) {
          return Response.json({ error: 'Ukuran audio tidak valid' }, { status: 400 });
        }
        const result = await env.AI.run('@cf/openai/whisper', {
          audio: Array.from(audioBytes),
          language: 'ar',
        });
        return Response.json({ ok: true, result }, { headers: CORS_HEADERS });
      } catch {
        return Response.json({ error: 'Whisper transcription failed' }, { status: 500 });
      }
    }

    // 3. Optional Cross-Device Cloud Sync (Cloudflare KV)
    if (url.pathname === '/api/sync') {
      if (!env.SYNC_KV) {
        return Response.json(
          { error: 'SYNC_KV binding belum dikonfigurasi; gunakan kode transfer manual atau file JSON.' },
          { status: 501 }
        );
      }
      const code = (url.searchParams.get('code') ?? '').trim().toUpperCase();
      if (!SYNC_CODE_RE.test(code)) {
        return Response.json({ error: 'Format kode sinkron tidak valid.' }, { status: 400 });
      }

      if (request.method === 'GET') {
        const data = await env.SYNC_KV.get(`sync:${code}`);
        if (!data) return Response.json({ error: 'Data tidak ditemukan untuk kode tersebut.' }, { status: 404 });
        return new Response(data, {
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
        });
      }

      if (request.method === 'PUT') {
        const bodyText = await request.text();
        if (!bodyText || bodyText.length > 150_000) {
          return Response.json({ error: 'Payload terlalu besar (maks 150 KB).' }, { status: 413 });
        }
        await env.SYNC_KV.put(`sync:${code}`, bodyText, { expirationTtl: 60 * 60 * 24 * 90 });
        return Response.json({ ok: true, savedAt: new Date().toISOString() }, { headers: CORS_HEADERS });
      }

      return Response.json({ error: 'Method not allowed' }, { status: 405 });
    }

    return env.ASSETS.fetch(request);
  },
};
