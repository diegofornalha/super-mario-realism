import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import net from 'node:net'; import { spawnSync } from 'node:child_process';
const RAIZ = new URL('..', import.meta.url).pathname, ler = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const man = JSON.parse(ler('modulos.json')), m = man.modulos[0];

test('o manifesto, o config.sh, o server.mjs e o package.json dizem o mesmo', () => {
  assert.equal(man.modulos.length, 1);
  assert.match(ler('mario/config.sh'), new RegExp(`^ID=${m.id}$`, 'm'));
  assert.ok(ler('mario/config.sh').includes(`PORTA_DE_TESTE:-${m.pagina.porta}`));
  assert.ok(ler('mario/server.mjs').includes(`process.env.PORTA || ${m.pagina.porta}`));
  assert.equal(JSON.parse(ler('package.json')).version, m.versao);
});

test('o jogo do módulo é o index.html da raiz (atualizou do original? cp index.html mario/ui/index.html)', () => {
  assert.ok(fs.readFileSync(path.join(RAIZ, 'index.html')).equals(fs.readFileSync(path.join(RAIZ, 'mario/ui/index.html'))));
});

test('liga, testa, exige o token e desliga', async () => {
  const porta = await new Promise(ok => { const s = net.createServer().listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => ok(p)); }); });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mario-')), token = 'a'.repeat(48), arq = path.join(dir, 'pagina.token');
  fs.writeFileSync(arq, token);
  const roda = s => spawnSync('sh', [path.join(RAIZ, 'mario', s)], { env: { ...process.env, MODULO_DIR: dir, MODULO_PAGINA_TOKEN: arq, PORTA_DE_TESTE: String(porta) }, encoding: 'utf8', timeout: 30_000 });
  const base = `http://127.0.0.1:${porta}`;
  try {
    for (let i = 0; i < 2; i++) { const r = roda('instalar.sh'); assert.equal(r.status, 0, r.stdout + r.stderr); } // ligar de novo também funciona
    assert.match(roda('testar.sh').stdout, /^teste=ok$/m);
    assert.equal((await fetch(base)).status, 403);
    assert.equal((await fetch(`${base}/?token=errado`)).status, 403);
    const r = await fetch(`${base}/?token=${token}`, { redirect: 'manual' });
    assert.equal(r.status, 303); assert.equal(r.headers.get('location'), '/');
    const cookie = r.headers.get('set-cookie').split(';')[0];
    assert.equal((await fetch(base, { headers: { cookie } })).status, 200);
    assert.equal((await fetch(`${base}/server.mjs`, { headers: { cookie } })).status, 404);
  } finally { const d = roda('desinstalar.sh'); assert.match(d.stdout, /=parado/); }
  await assert.rejects(fetch(base));
  fs.rmSync(dir, { recursive: true, force: true });
});
