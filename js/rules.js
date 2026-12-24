/* Game rules with no page code, so the tests can play the story in Node. */
const Rules = (() => {
  const D = typeof module !== 'undefined' ? require('./story.js') : {SCENES, CALLINGS, KEEPSAKES, MEMORIES};
  const PRON = {they:['they','them','their'], she:['she','her','her'], he:['he','him','his']};
  const val = (v, s) => typeof v === 'function' ? v(s) : v;
  const make = b => {
    const s = {v:1, name:b.name, pron:b.pron, look:b.look, calling:b.calling, keep:b.keep,
      st:{nerve:1, wit:1, heart:1}, love:{ister:0, dacey:0, oriel:0}, partner:'', fl:{}, mem:5,
      i:0, phase:'ask', seen:{p:[], w:[], l:[]}, log:[]};
    s.st[D.CALLINGS[b.calling][1]] += 2; s.st[D.KEEPSAKES[b.keep][1]] += 1;
    s.i = find(s, 0); enter(s); return s;
  };
  const ok = (sc, s) => {
    if (sc.when && !sc.when(s)) return false;
    if (sc.lover) return !s.partner && s.love[sc.lover] >= 5;
    return true;
  };
  const find = (s, from) => {
    let i = from; while (i < D.SCENES.length && !ok(D.SCENES[i], s)) i++;
    // Of the people who might love you, the closest speaks first.
    if (D.SCENES[i] && D.SCENES[i].lover) {
      const open = D.SCENES.map((c, n) => [c, n]).filter(([c]) => c.lover && ok(c, s) && !s.fl['asked_'+c.lover]);
      if (open.length) return open.sort((a, b) => s.love[b[0].lover] - s.love[a[0].lover])[0][1];
      while (D.SCENES[i].lover || !ok(D.SCENES[i], s)) i++;
    }
    return i;
  };
  const enter = s => {
    const c = D.SCENES[s.i], add = (k, v) => v && !s.seen[k].includes(v) && s.seen[k].push(v);
    add('p', val(c.who, s)); add('w', c.place); add('l', c.lore);
  };
  const apply = (s, fx) => {
    const out = [];
    (fx || '').split(' ').filter(Boolean).forEach(f => {
      if (f[0] === '!') { s.fl[f.slice(1)] = 1; return; }
      if (f.startsWith('love:')) { s.partner = f.slice(5); return; }
      const [, k, n] = f.match(/^(\w+)([+-]\d+)$/), d = +n;
      if (k === 'mem') { s.mem = Math.max(0, s.mem + d); out.push({k, d, lost: D.MEMORIES[4 - s.mem]}); }
      else if (k in s.love) { s.love[k] += d; out.push({k, d}); }
      else { s.st[k] += d; out.push({k, d}); }
    });
    return out;
  };
  const meets = (s, need) => { if (!need) return true; const [, k, n] = need.match(/(\D+)(\d+)/); return s.st[k] >= +n; };
  const answer = (s, yes) => {
    const c = D.SCENES[s.i], a = yes ? c.y : c.n, pass = meets(s, a.need);
    s.res = {yes, text: pass ? a.t : a.f, fx: apply(s, pass ? a.fx : a.ffx), miss: !pass, end: a.end || ''};
    if (c.lover) s.fl['asked_' + c.lover] = 1;
    if (s.mem === 0 && !s.res.end) s.res.end = 'guttered';
    s.log.push([c.id, yes ? 1 : 0]); s.phase = 'told';
  };
  const next = s => {
    if (s.res.end) { s.phase = 'end'; s.end = s.res.end; return; }
    const lover = D.SCENES[s.i].lover;
    s.i = find(s, lover ? D.SCENES.findIndex(c => c.lover) : s.i + 1); s.phase = 'ask'; s.res = null; enter(s);
  };
  const fill = (t, s) => { const p = PRON[s.pron] || PRON.they;
    return val(t, s).replace(/\{name\}/g, s.name).replace(/\{they\}/g, p[0]).replace(/\{them\}/g, p[1]).replace(/\{their\}/g, p[2]); };
  return {make, answer, next, fill, val, meets, PRON};
})();
if (typeof module !== 'undefined') module.exports = Rules;
