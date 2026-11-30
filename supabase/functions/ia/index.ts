// Función "ia": recibe el texto (y foto opcional) de la app y consulta la API de DeepSeek (formato Anthropic).
// La clave vive SOLO en los secretos de Supabase: DEEPSEEK_API_KEY y ALLOWED_EMAIL.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

const cors = {
  'Access-Control-Allow-Origin': 'https://manuelromero86.github.io',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const out = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return out(405, { code: 'method' });

  // Solo tu usuario puede gastar saldo de la API. Sin ALLOWED_EMAIL no entra nadie.
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!);
  const token = (req.headers.get('Authorization') || '').replace('Bearer ', '');
  const { data } = await sb.auth.getUser(token);
  const allowed = (Deno.env.get('ALLOWED_EMAIL') || '').toLowerCase();
  if (!allowed || data?.user?.email?.toLowerCase() !== allowed) return out(403, { code: 'not_allowed' });

  let body;
  try { body = await req.json(); } catch { return out(400, { code: 'bad_request' }); }
  const { prompt, image } = body || {};
  if (typeof prompt !== 'string' || !prompt || prompt.length > 60000 || (image && String(image).length > 5_000_000))
    return out(400, { code: 'bad_request' });

  const content: unknown[] = [];
  if (image) content.push({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: image } });
  content.push({ type: 'text', text: prompt });

  const r = await fetch('https://api.deepseek.com/anthropic/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': Deno.env.get('DEEPSEEK_API_KEY') || '',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model: 'deepseek-flash', // lee texto y fotos
      thinking: { type: 'disabled' }, // más rápido y barato
      max_tokens: 8000,
      messages: [{ role: 'user', content }],
    }),
  });
  if (!r.ok) {
    console.error('DeepSeek', r.status, await r.text());
    return out(502, { code: r.status === 429 ? 'rate_limited' : r.status === 401 ? 'bad_key' : r.status === 402 ? 'no_balance' : 'api_error' });
  }
  const j = await r.json();
  if (j.stop_reason === 'refusal') return out(422, { code: 'refused' });
  return out(200, { text: j.content.filter((b: any) => b.type === 'text').map((b: any) => b.text).join('') });
});
