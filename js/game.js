/* Screens, saving, swipes, keys and sound. */
{
  const KEY = 'ebb-road-1', $ = q => document.querySelector(q), app = $('#app'), book = $('#book');
  const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const rich = t => esc(t).split('\n\n').map(p => `<p>${p.replace(/\*(.+?)\*/g, '<em>$1</em>')}</p>`).join('');
  const LABEL = {nerve:'Nerve', wit:'Wit', heart:'Heart', ister:'Ister', dacey:'Dacey', oriel:'Oriel'};
  let save = {game:null, mark:null, ends:[], opt:{sound:false, timer:true}};
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.opt) save = o; } catch (e) {}
  const keepSave = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };
  let G = save.game, clock = 0, screen = 'title', busy = 0;
  const say = t => { $('#live').textContent = t; };
  const wick = on => `<svg viewBox="0 0 15 24" aria-hidden="true"><path d="M8 23C-1 20 0 12 7 1c1 7 8 10 7 16-1 4-3 6-6 6z" fill="${on?'#ffd75e':'none'}" stroke="${on?'#ffd75e':'#5d8c8e'}" stroke-width="1.5"/></svg>`;

  /* ---- sound: surf made from noise, a bell for each answer ---- */
  let ac, surf;
  const sound = () => {
    if (!save.opt.sound) { if (surf) surf.gain.value = 0; return; }
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        const b = ac.createBuffer(1, ac.sampleRate*4, ac.sampleRate), d = b.getChannelData(0); let l = 0;
        for (let i = 0; i < d.length; i++) d[i] = l = l*.985 + (Math.random()*2-1)*.05;
        const n = ac.createBufferSource(), swell = ac.createGain(), lfo = ac.createOscillator(), amt = ac.createGain(); surf = ac.createGain();
        n.buffer = b; n.loop = true; lfo.frequency.value = .11; amt.gain.value = .35; swell.gain.value = .55;
        lfo.connect(amt).connect(swell.gain); n.connect(swell).connect(surf).connect(ac.destination); n.start(); lfo.start();
      }
      ac.resume(); surf.gain.value = .5;
    } catch (e) {}
  };
  const bell = f => { if (!ac || !save.opt.sound) return;
    [1, 2.4, 3.9].forEach((m, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.frequency.value = f*m; g.gain.setValueAtTime(.11/(i+1), t); g.gain.exponentialRampToValueAtTime(.0004, t+1.8/(i+1));
      o.connect(g).connect(ac.destination); o.start(); o.stop(t+2); }); };

  /* ---- title ---- */
  const title = () => {
    screen = 'title'; clearTimeout(clock);
    app.innerHTML = `<section class="cover"><div class="art">${Art.scene('gate')}</div><div><h1>The Ebb Road</h1>
      <p>Once in a generation the sea goes out for forty nights. This time it has taken your sister’s name with it. Go down and get it back. Every choice is a yes or a no.</p>
      <div class="row">${G ? '<button class="main" id="go">Continue</button><button class="quiet" id="new">New story</button>' : '<button class="main" id="new">Begin</button>'}<button class="quiet" id="jr">Endings and options</button></div></div></section>`;
    if (G) $('#go').onclick = () => { sound(); show(); };
    $('#new').onclick = () => { sound(); maker(); };
    $('#jr').onclick = () => journal('opt');
  };

  /* ---- character builder ---- */
  let D = {name:'', pron:'they', look:{skin:1, style:3, hair:1, coat:0}, calling:'diver', keep:'whistle'};
  const maker = () => {
    screen = 'make';
    const radio = (n, v, on, html, cls = '') => `<label class="${cls}"><input type="radio" name="${n}" value="${v}" ${on?'checked':''}>${html}</label>`;
    const sw = (n, a, lab) => `<fieldset><legend>${lab}</legend><div class="opts">${a.map((c, i) => radio(n, i, D.look[n]===i, `<span style="background:${c[0]}"><i class="sr">${lab} ${i+1}</i></span>`, 'sw')).join('')}</div></fieldset>`;
    const card = (n, o, lab) => `<fieldset><legend>${lab}</legend><div class="opts big three">${Object.entries(o).map(([k, v]) => radio(n, k, D[n]===k, `<span><b>${v[0]}</b>${v[2]} <em>${LABEL[v[1]]} +${n==='calling'?2:1}</em></span>`)).join('')}</div></fieldset>`;
    app.innerHTML = `<section class="make"><form><div class="side"><div class="pic" id="pic">${Art.you(D.look)}</div></div><div>
      <h1>Who are you?</h1><p>Somebody in Saltry has to remember. It’s you.</p>
      <fieldset><label class="n" for="nm">Your name</label><input type="text" id="nm" maxlength="18" autocomplete="off" placeholder="Ansel, Isolde, Rook…" value="${esc(D.name)}"></fieldset>
      <fieldset><legend>Pronouns</legend><div class="opts">${['they','she','he'].map(p => radio('pron', p, D.pron===p, `<span>${p}/${Rules.PRON[p][1]}</span>`)).join('')}</div></fieldset>
      ${sw('skin', Art.SKINS, 'Skin')}<fieldset><legend>Hair</legend><div class="opts">${Art.STYLES.map((s, i) => radio('style', i, D.look.style===i, `<span>${s[0].toUpperCase()+s.slice(1)}</span>`)).join('')}</div></fieldset>
      ${sw('hair', Art.HAIRC, 'Hair colour')}${sw('coat', Art.COATS, 'Coat')}
      ${card('calling', CALLINGS, 'What do you do in Saltry?')}${card('keep', KEEPSAKES, 'What’s in your pocket?')}
      <p>Nerve, Wit and Heart decide whether bold answers come off. Your five lights are your memories. Don’t lose them all.</p>
      <button class="main">Hear the bells</button></div></form></section>`;
    const f = $('form');
    f.oninput = e => { const {name, value, id} = e.target;
      if (id === 'nm') D.name = value; else if (name in D.look) { D.look[name] = +value; $('#pic').innerHTML = Art.you(D.look); } else D[name] = value; };
    f.onsubmit = e => { e.preventDefault();
      G = Rules.make({...D, look:{...D.look}, name:D.name.trim().replace(/[{}*]/g, '') || 'Rook'});
      save.mark = JSON.stringify(G); store(); chapter(); };
  };
  const store = () => { save.game = G; keepSave(); };

  const chapter = () => {
    screen = 'card'; const c = CHAPTERS[SCENES[G.i].ch];
    app.innerHTML = `<section class="card">${wick(1).replace('stroke="#ffd75e"','stroke="#a9414f"').replace('fill="#ffd75e"','fill="#c4505d"')}<h1>${c[0]}</h1><p>${c[1]}</p><button class="main" id="on">Turn the page</button></section>`;
    $('#on').onclick = () => show(); $('#on').focus({preventScroll:true}); bell(262);
  };

  /* ---- one scene ---- */
  const show = () => {
    clearTimeout(clock);
    if (G.phase === 'end') return ending();
    screen = 'play';
    const c = SCENES[G.i], who = Rules.val(c.who, G), told = G.phase === 'told', r = G.res;
    const need = a => { if (!a.need) return ''; const [, k, n] = a.need.match(/(\D+)(\d+)/);
      return `<small>${LABEL[k]} ${n}: ${Rules.meets(G, a.need) ? 'you have it' : `risky (${G.st[k]})`}</small>`; };
    const text = told ? rich(Rules.fill(r.text, G)) + chips(r) : `${rich(Rules.fill(c.t, G))}`;
    const timed = c.timer && save.opt.timer && !told;
    const act = told ? `<button class="main wide" id="on">${r.end ? 'See how it ends' : 'Go on'}</button>`
      : `<h2>${esc(c.q)}</h2>${timed ? `<div class="time"><i style="animation-duration:${c.timer}s"></i></div>` : ''}<button class="no" id="n">No${need(c.n)}</button><button class="yes" id="y">Yes${need(c.y)}</button>`;
    app.innerHTML = `<section class="play ${told?'':'new'}"><div class="stage"><div class="bg">${Art.scene(c.place)}</div>${who ? `<div class="who">${Art.person(who)}</div>` : ''}
      <div class="tag">${who ? `${PEOPLE[who][0]}<small>${PLACES[c.place][0]}</small>` : PLACES[c.place][0]}</div>
      <div class="top"><div class="mem" role="img" aria-label="${G.mem} of 5 memories left">${[1,2,3,4,5].map(i => wick(i <= G.mem)).join('')}</div><nav><button id="jr">Journal</button></nav></div></div>
      <div class="page"><div class="text" tabindex="0"><div>${text}</div></div><div class="act"><div>${act}</div></div></div></section>`;
    $('#jr').onclick = () => journal('me');
    if (told) $('#on').onclick = go; else { $('#y').onclick = () => pick(true); $('#n').onclick = () => pick(false); }
    if (timed) $('.time i').onanimationend = () => pick(false);
    say(told ? Rules.fill(r.text, G) : Rules.fill(c.t, G) + ' ' + c.q);
    swipe($('.play'));
  };
  const chips = r => r.fx.length || r.miss ? `<ul class="fx">${r.miss ? '<li class="bad">It went wrong</li>' : ''}${r.fx.map(f =>
    f.k === 'mem' ? `<li class="bad">Lost: ${f.lost}</li>` : `<li>${f.k in G.st ? `${LABEL[f.k]} +${f.d}` : `${LABEL[f.k]} is closer to you`}</li>`).join('')}</ul>` : '';
  const pick = yes => { if (screen !== 'play' || G.phase !== 'ask' || Date.now() < busy) return; busy = Date.now() + 250;
    Rules.answer(G, yes); store(); bell(yes ? 523 : 392); show(); };
  const go = () => { if (screen !== 'play' || G.phase !== 'told' || Date.now() < busy) return; busy = Date.now() + 250;
    const ch = SCENES[G.i].ch; Rules.next(G);
    if (G.phase !== 'end' && SCENES[G.i].ch !== ch) { save.mark = JSON.stringify(G); store(); return chapter(); }
    store(); show(); };
  const swipe = el => { let x, y, on = 0;
    el.onpointerdown = e => { x = e.clientX; y = e.clientY; on = e.pointerType !== 'mouse'; };
    el.onpointercancel = () => { on = 0; };
    el.onpointerup = e => { if (!on) return; on = 0; const dx = e.clientX - x, dy = e.clientY - y;
      if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy)*1.8) return; G.phase === 'ask' ? pick(dx > 0) : go(); }; };

  /* ---- endings ---- */
  const ending = () => {
    screen = 'end'; const e = ENDINGS[G.end], id = G.end + (e.bad ? '' : ':' + (G.partner || 'none'));
    if (!save.ends.includes(id)) { save.ends.push(id); keepSave(); }
    app.innerHTML = `<section class="cover end"><div class="art">${Art.scene(e.place)}</div><div><h1>${e.title}</h1><p><em>${e.sub}</em></p>${rich(Rules.fill(e.t, G))}
      ${e.bad ? '' : `<div class="epi"><div>${G.partner ? Art.person(G.partner) : Art.you(G.look)}</div>${rich(EPILOGUES[G.partner || 'none'][G.end])}</div>`}
      <div class="row">${save.mark ? '<button class="main" id="back">Replay this chapter</button>' : ''}<button class="quiet" id="again">New story</button><button class="quiet" id="jr">All endings</button></div></div></section>`;
    if ($('#back')) $('#back').onclick = rewind;
    $('#again').onclick = maker; $('#jr').onclick = () => journal('opt'); say(e.title);
  };
  const rewind = () => { G = JSON.parse(save.mark); store(); if (book.open) book.close(); chapter(); };

  /* ---- journal ---- */
  const journal = tab => {
    const bar = $('.time i'); if (bar) bar.style.animationPlayState = 'paused';
    const T = G ? {me:'You', p:'People', w:'World', opt:'Endings'} : {opt:'Endings'}; if (!T[tab]) tab = 'opt';
    const meter = (l, v, m, c) => `<div class="bar"><span>${l}</span><i style="--w:${Math.min(100, v/m*100)}%;--c:${c}"></i><b>${v}</b></div>`;
    let h = '';
    if (tab === 'me') h = `<div class="me"><div>${Art.you(G.look)}</div><div><h3 style="margin-top:0">${esc(G.name)}</h3><p>${CALLINGS[G.calling][0]}. Carries ${KEEPSAKES[G.keep][0].replace(/^A /,'a ').replace(/^Father/,'your father')}.</p></div></div>
      <h3>Build</h3>${['nerve','wit','heart'].map(k => meter(LABEL[k], G.st[k], 14, '#2f787a')).join('')}
      <h3>Closeness</h3>${['ister','dacey','oriel'].filter(k => G.seen.p.includes(k)).map(k => meter(LABEL[k]+(G.partner===k?' ♥':''), G.love[k], 14, '#c4505d')).join('') || '<p>You haven’t met anyone yet.</p>'}
      <h3>Memories</h3><ul>${MEMORIES.map((m, i) => `<li>${i < G.mem ? m : `<s>${m}</s> (lost)`}</li>`).join('')}</ul>`;
    if (tab === 'p') h = Object.entries(PEOPLE).map(([k, v]) => G.seen.p.includes(k) ? `<div class="per"><div class="p">${Art.person(k)}</div><div><b>${v[0]}</b><em>${v[1]}</em><p>${v[2]}</p></div></div>` : '').join('') + `<p class="lock">${Object.keys(PEOPLE).filter(k => !G.seen.p.includes(k)).length} still to meet</p>`;
    if (tab === 'w') h = '<h3 style="margin-top:0">Places</h3>' + Object.entries(PLACES).filter(([k]) => G.seen.w.includes(k)).map(([k, v]) => `<div class="per"><div class="w">${Art.scene(k)}</div><div><b>${v[0]}</b><p>${v[1]}</p></div></div>`).join('') +
      '<h3>What you’ve learned</h3>' + Object.entries(LORE).filter(([k]) => G.seen.l.includes(k)).map(([, v]) => `<p><b>${v[0]}.</b> ${v[1]}</p>`).join('') + `<p class="lock">${Object.keys(LORE).filter(k => !G.seen.l.includes(k)).length} secrets left</p>`;
    if (tab === 'opt') { const N = {ister:'with Ister', dacey:'with Dacey', oriel:'with Oriel', none:'on your own'};
      h = Object.entries(ENDINGS).map(([k, e]) => { const f = save.ends.filter(i => i.split(':')[0] === k);
        return `<div class="per ${f.length?'':'lock'}"><div class="w">${f.length ? Art.scene(e.place) : ''}</div><div><b>${f.length ? e.title : 'Not found yet'}</b><p>${f.length ? e.sub + (e.bad ? '' : ': ' + f.map(i => N[i.split(':')[1]]).join(', ')) : 'Another way it could go.'}</p></div></div>`; }).join('') +
      `<p>${save.ends.length} of 17 endings found</p><h3>Options</h3><label class="ck"><input type="checkbox" id="snd" ${save.opt.sound?'checked':''}>Sea and bells sound</label><label class="ck"><input type="checkbox" id="tim" ${save.opt.timer?'checked':''}>Timer on quick choices (running out means no)</label>
      <p>Play with the buttons, swipe right for yes and left for no, or press Y and N.</p>` + (G && screen !== 'title' ? `<p>${save.mark ? '<button class="quiet" id="rw">Restart this chapter</button> ' : ''}<button class="quiet" id="ti">Title screen</button></p>` : ''); }
    book.innerHTML = `<div class="jr"><header><h2>Journal</h2><button class="quiet" id="cl">Close</button></header><div class="tabs" role="tablist">${Object.entries(T).map(([k, v]) => `<button role="tab" data-k="${k}" aria-selected="${k===tab}">${v}</button>`).join('')}</div>${h}</div>`;
    book.querySelectorAll('[data-k]').forEach(b => b.onclick = () => journal(b.dataset.k));
    $('#cl').onclick = () => book.close();
    if (tab === 'opt') { $('#snd').onchange = e => { save.opt.sound = e.target.checked; keepSave(); sound(); bell(523); }; $('#tim').onchange = e => { save.opt.timer = e.target.checked; keepSave(); };
      if ($('#rw')) $('#rw').onclick = rewind; if ($('#ti')) $('#ti').onclick = () => { book.close(); title(); }; }
    if (!book.open) book.showModal(); book.scrollTop = 0;
  };
  book.onclose = () => { const t = $('.time'); if (!t) return; if (!save.opt.timer) t.remove(); else t.firstChild.style.animationPlayState = ''; };
  book.onclick = e => { if (e.target === book) book.close(); };

  addEventListener('keydown', e => {
    if (book.open || e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.target.matches('input')) return;
    const k = e.key.toLowerCase();
    if (screen === 'play') { if (G.phase === 'ask') { if (k === 'y' || k === 'arrowright') pick(true); if (k === 'n' || k === 'arrowleft') pick(false); }
      else if (k === 'enter' || k === ' ' || k === 'arrowright') { if (e.target.matches('button')) return; e.preventDefault(); go(); } if (k === 'j') journal('me'); }
  });
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : save.opt.sound && ac.resume(); });

  const hot = window.claude && window.claude.hot;
  const start = d => { if (d && d.play && G) show(); else title(); };
  if (hot && hot.snapshot) hot.snapshot(() => ({play: screen === 'play'}));
  hot && hot.ready ? hot.ready(start) : start(hot && hot.data);
  if ('serviceWorker' in navigator && /github\.io$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
}
