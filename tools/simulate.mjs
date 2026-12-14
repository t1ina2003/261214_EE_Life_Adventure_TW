// Simulate many playthroughs through data.js graph + ending logic mirrored from index.html determineEnding
import fs from 'fs';
const window = {}; eval(fs.readFileSync(new URL('../data.js', import.meta.url), 'utf8'));
const D = window.GAME_DATA, byId = Object.fromEntries(D.nodes.map(n => [n.id, n]));
function determineEnding(f, s) {
  const career = f.career || '';
  if (f.leak) return 'cctv';
  if (career === 'professor' && f.complain_prof) return 'brain';
  if (career === 'professor') return 'professor';
  if (career === 'phd_abroad' || (f.abroad_offer && f.final === 'push' && s.skill >= 65)) return 'abroad';
  if (career === 'taipower' || career === 'state') return 'taipower';
  if (career === 'hometown') return 'hometown';
  if (career === 'startup') return 'startup';
  if (career === 'foreign') return 'foreign';
  if (f.background === 'rich' && s.happy >= 68) return 'dog';
  if (f.gender === 'female' && career === 'ic') return 'woman';
  if (career === 'ic' && f.dcard_rant && s.pride >= 62) return 'kong';
  if (career === 'ic' && (s.gpa >= 68 || s.skill >= 75)) return 'elite';
  if (career === 'tsmc' && s.money >= 120) return 'paper';
  if (career === 'system') return 'system';
  if (career === 'tsmc') return 'paper';
  if (career === 'ic') return 'elite';
  if (s.money >= 120) return 'paper';
  if (s.happy >= 68) return 'dog';
  return 'system';
}
let seed = 42; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const endingsSeen = {}, backgrounds = [['normal',{}],['rich',{money:80,happy:10}],['rural',{social:10,pride:5,money:-5}],['genius',{gpa:18,skill:15,social:-5}]];
let finished = 0, softlocks = 0;
for (let run = 0; run < 4000; run++) {
  const [bg, bonus] = backgrounds[run % 4];
  const stats = { gpa:55, liver:20, money:10, happy:60, social:55, pride:50, skill:50 };
  for (const [k,v] of Object.entries(bonus)) stats[k] += v;
  const flags = { gender: ['male','female','na'][run % 3], background: bg };
  let cur = 'n01', steps = 0;
  while (cur !== 'END' && steps++ < 200) {
    const node = byId[cur]; if (!node) { softlocks++; break; }
    const avail = node.choices.filter(c => !c.req?.min || Object.entries(c.req.min).every(([k,v]) => stats[k] >= v));
    if (!avail.length) { softlocks++; break; }
    const c = avail[Math.floor(rnd() * avail.length)];
    for (const [k,v] of Object.entries(c.effects || {})) { stats[k] += v; if (k !== 'money') stats[k] = Math.max(0, Math.min(100, stats[k])); }
    Object.assign(flags, c.flags || {});
    cur = c.next;
  }
  if (cur === 'END') { finished++; const e = determineEnding(flags, stats); endingsSeen[e] = (endingsSeen[e] || 0) + 1; }
}
console.log(JSON.stringify({ runs: 4000, finished, softlocks, endingsSeen, endingsCovered: Object.keys(endingsSeen).length + '/' + D.endings.length }, null, 2));
if (softlocks || finished !== 4000) process.exit(1);
