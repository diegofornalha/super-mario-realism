// Página do módulo mario-realism (contrato do modulos.json do meu-bot), só em 127.0.0.1. Serve um arquivo: o jogo.
//   pelo meu-bot: o instalar.sh sobe com MODULO_PAGINA_TOKEN (arquivo com o token) e PORTA
//   sozinho:      node mario/server.mjs   →  http://127.0.0.1:8898
import http from 'node:http'; import fs from 'node:fs'; import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const JOGO = fileURLToPath(new URL('./ui/index.html', import.meta.url));
const PORTA = Number(process.env.PORTA || 8898);
const TOKEN_ARQ = process.env.MODULO_PAGINA_TOKEN || '';
// O jogo é um HTML com script e estilo embutidos e não busca nada: a CSP deixa só isso e fecha a rede.
const CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'";

const texto = (res, s, t) => { res.writeHead(s, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }); res.end(t); };
const tokenAtual = () => { try { return fs.readFileSync(TOKEN_ARQ, 'utf8').trim() || null; } catch { return null; } };
const igual = (a, b) => { const x = Buffer.from(String(a ?? '')), y = Buffer.from(String(b ?? '')); return x.length === y.length && x.length > 0 && crypto.timingSafeEqual(x, y); };
const cookieDe = req => { for (const p of String(req.headers.cookie || '').split(';')) { const [k, ...v] = p.trim().split('='); if (k === 'modulo') return v.join('='); } return null; };

http.createServer((req, res) => {
  if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host || '')) return texto(res, 403, 'só em 127.0.0.1');
  if (req.method !== 'GET' && req.method !== 'HEAD') return texto(res, 405, 'método não aceito');
  let u; try { u = new URL(req.url, 'http://127.0.0.1'); } catch { return texto(res, 400, 'endereço inválido'); }
  if (TOKEN_ARQ) {
    const t = tokenAtual();
    // O app abre com ?token=…: vira cookie e sai da URL.
    if (t !== null && igual(u.searchParams.get('token'), t)) { res.writeHead(303, { location: '/', 'set-cookie': `modulo=${t}; HttpOnly; SameSite=Strict; Path=/`, 'cache-control': 'no-store' }); return res.end(); }
    const auth = String(req.headers.authorization || '');
    if (t === null || !(igual(cookieDe(req), t) || (auth.startsWith('Bearer ') && igual(auth.slice(7).trim(), t)))) return texto(res, 403, 'sem token');
  }
  if (u.pathname !== '/') return texto(res, 404, 'não existe');
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'content-security-policy': CSP, 'referrer-policy': 'no-referrer' });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(JOGO).on('error', () => res.destroy()).pipe(res);
}).listen(PORTA, '127.0.0.1', () => console.log(`Super Mario Realism em http://127.0.0.1:${PORTA}${TOKEN_ARQ ? ' (com token)' : ''}`));
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => process.exit(0));
