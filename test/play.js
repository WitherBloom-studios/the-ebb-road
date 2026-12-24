// Plays the story thousands of times with random answers: node test/play.js
const R = require('../js/rules.js'), D = require('../js/story.js'), A = require('../js/art.js');
const ends = {}, love = {}, seen = new Set(); let steps = 0, min = 99, max = 0;
const pick = a => a[Math.random() * a.length | 0];
for (let g = 0; g < 5000; g++) {
  const s = R.make({name:'Test', pron:pick(['they','she','he']), look:{}, calling:pick(Object.keys(D.CALLINGS)), keep:pick(Object.keys(D.KEEPSAKES))});
  let n = 0;
  while (s.phase !== 'end') {
    const c = D.SCENES[s.i]; seen.add(c.id);
    if (!A.scenes.includes(c.place)) throw Error('no art for ' + c.place);
    const w = R.val(c.who, s); if (w && !A.cast.includes(w)) throw Error('no portrait ' + w);
    const chk = t => { const x = R.fill(t, s); if (/undefined|[{}]/.test(x)) throw Error(c.id + ': ' + x); };
    chk(c.t); R.answer(s, Math.random() < .5); chk(s.res.text); R.next(s);
    if (++n > 60) throw Error('loop');
  }
  steps += n; min = Math.min(min, n); max = Math.max(max, n);
  const e = D.ENDINGS[s.end]; const x = R.fill(e.t, s); if (/undefined|[{}]/.test(x)) throw Error(x);
  if (!e.bad && !D.EPILOGUES[s.partner || 'none'][s.end]) throw Error('no epilogue');
  ends[s.end] = (ends[s.end] || 0) + 1; love[s.partner || 'none'] = (love[s.partner || 'none'] || 0) + 1;
}
const miss = D.SCENES.map(c => c.id).filter(i => !seen.has(i));
if (miss.length) throw Error('never reached: ' + miss);
if (Object.keys(ends).length !== 5) throw Error('an ending was never reached');
const words = JSON.stringify([D.SCENES, D.ENDINGS, D.EPILOGUES]).split(/\s+/).length;
console.log({scenes: D.SCENES.length, min, max, avg: +(steps/5000).toFixed(1), ends, love, words});
