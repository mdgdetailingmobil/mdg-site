// Contor anonim pentru site (fără cookie-uri, fără date personale).
// /api/e?ev=...  -> crește contorul zilei pentru evenimentul ales
// /stats?k=CHEIE -> pagina privată cu cifrele (CHEIE = secretul STATS_KEY din Cloudflare)
const EV = ['vizita', 'cos', 'rezervare', 'whatsapp', 'telefon'];
const NUME = { vizita: 'Vizitatori', cos: 'Au deschis coșul', rezervare: 'Rezervări trimise', whatsapp: 'WhatsApp direct', telefon: 'Apeluri' };
const norm = (x) => String(x || '').trim().toLowerCase();
const zi = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(d);

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === '/api/e') {
      const ev = u.searchParams.get('ev');
      if (req.method === 'POST' && EV.includes(ev) && env.STATS) {
        const k = zi(new Date()) + ':' + ev;
        const v = parseInt((await env.STATS.get(k)) || '0', 10) + 1;
        await env.STATS.put(k, String(v));
      }
      return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
    }
    if (u.pathname === '/stats') {
      if (!env.STATS_KEY || norm(u.searchParams.get('k')) !== norm(env.STATS_KEY) || !env.STATS) {
        return new Response('Pagina nu există.', { status: 404 });
      }
      return new Response(await pagina(env), {
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
      });
    }
    return env.ASSETS.fetch(req);
  },
};

async function pagina(env) {
  const zile = [];
  const acum = Date.now();
  for (let i = 0; i < 30; i++) zile.push(zi(new Date(acum - i * 86400000)));
  const rand = await Promise.all(zile.map(async (d) => {
    const v = await Promise.all(EV.map((e) => env.STATS.get(d + ':' + e)));
    return { d, v: v.map((x) => parseInt(x || '0', 10)) };
  }));
  const tot = EV.map((_, j) => rand.reduce((s, r) => s + r.v[j], 0));
  const pct = (a, b) => (b ? Math.round((a / b) * 100) + '%' : '–');
  const fmt = (d) => d.slice(8, 10) + '.' + d.slice(5, 7);
  const rows = rand.filter((r) => r.v.some((x) => x)).map((r) =>
    `<tr><td>${fmt(r.d)}</td>${r.v.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('') ||
    `<tr><td colspan="6">Încă nu sunt date.</td></tr>`;
  return `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Statistici MDG</title>
<style>body{margin:0;font:16px/1.5 system-ui,sans-serif;background:#F3F6FA;color:#12203A}main{max-width:760px;margin:0 auto;padding:20px 16px}
h1{font-size:26px;margin:0 0 4px}p{margin:0 0 16px;color:#4A5A73}.k{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:18px}
.c{background:#fff;border-radius:12px;padding:14px}.c b{display:block;font-size:30px;color:#2D5A9E}.c span{font-size:14px;color:#4A5A73}.c i{font-style:normal;color:#B84700;font-size:14px}
table{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;font-size:14px}th,td{padding:8px 6px;text-align:right;border-bottom:1px solid #E3E9F1}th:first-child,td:first-child{text-align:left}th{background:#0E1B2E;color:#FFB37A;font-size:12px}</style></head>
<body><main><h1>Statistici site</h1><p>Ultimele 30 de zile. Vizitele tale de pe acest dispozitiv nu se numără.</p>
<div class="k">
<div class="c"><b>${tot[0]}</b><span>Vizitatori</span></div>
<div class="c"><b>${tot[1]}</b><span>Au deschis coșul</span> <i>${pct(tot[1], tot[0])} din vizitatori</i></div>
<div class="c"><b>${tot[2]}</b><span>Rezervări trimise</span> <i>${pct(tot[2], tot[0])} din vizitatori</i></div>
<div class="c"><b>${tot[3] + tot[4]}</b><span>WhatsApp / apeluri directe</span></div>
</div>
<table><thead><tr><th>Zi</th>${EV.map((e) => `<th>${NUME[e]}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>
</main><script>try{localStorage.setItem('mdg_eu','1')}catch(e){}</script></body></html>`;
}
