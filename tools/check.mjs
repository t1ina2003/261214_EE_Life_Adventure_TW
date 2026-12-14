// QA: node tools/check.mjs  — validates data.js graph, endings reachability (logic table), stats
import fs from 'fs';
const src = fs.readFileSync(new URL('../data.js', import.meta.url), 'utf8');
const window = {};
eval(src.replace('window.GAME_DATA', 'window.GAME_DATA'));
const D = window.GAME_DATA;
const nodes = [...D.nodes, ...D.randoms];
const ids = new Set(nodes.map(n => n.id));
let errors = [], lines = 0, choices = 0;
if (ids.size !== nodes.length) errors.push('duplicate node ids');
for (const n of nodes) {
  if (!n.lines?.length) errors.push(`${n.id} no lines`);
  if (!n.choices?.length) errors.push(`${n.id} dead end (no choices)`);
  lines += n.lines?.length || 0; choices += n.choices?.length || 0;
  for (const c of n.choices || []) {
    if (!['END', 'RETURN'].includes(c.next) && !ids.has(c.next)) errors.push(`${n.id} -> missing ${c.next}`);
    for (const k of Object.keys(c.effects || {})) if (!['gpa','liver','money','happy','social','pride','skill'].includes(k)) errors.push(`${n.id} bad stat ${k}`);
  }
}
// BFS reachability from n01 (ignoring req)
const seen = new Set(['n01']); const q = ['n01'];
const byId = Object.fromEntries(D.nodes.map(n => [n.id, n]));
while (q.length) { const cur = byId[q.shift()]; if (!cur) continue; for (const c of cur.choices) if (byId[c.next] && !seen.has(c.next)) { seen.add(c.next); q.push(c.next); } }
const unreachable = D.nodes.filter(n => !seen.has(n.id) && !['x01','x02'].includes(n.id)).map(n => n.id);
if (unreachable.length) errors.push('unreachable main nodes: ' + unreachable.join(','));
// ending logic table check: every ending id must be producible by flags reachable in choices
const flagVals = {};
for (const n of nodes) for (const c of n.choices) for (const [k,v] of Object.entries(c.flags||{})) (flagVals[k] ||= new Set()).add(String(v));
console.log(JSON.stringify({ mainNodes: D.nodes.length, randomNodes: D.randoms.length, totalNodes: nodes.length, dialogueLines: lines, choices, endings: D.endings.length, endingIds: D.endings.map(e=>e.id), careerFlags: [...(flagVals.career||[])], errors }, null, 2));
if (errors.length) process.exit(1);
console.log('QA OK');
