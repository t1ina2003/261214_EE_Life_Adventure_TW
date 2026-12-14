// 肖像/表情/場景觸發統計：用全部 239 句台詞跑 portraits.js，確認每種表情都會出現、圖檔都存在。
import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const system = require(join(root, "portraits.js"));

const windowStub = {};
new Function("window", readFileSync(join(root, "data.js"), "utf8"))(windowStub);
const data = windowStub.GAME_DATA;
const nodes = [...data.nodes, ...data.randoms];
const baseStats = { gpa: 55, liver: 20, money: 10, happy: 60, social: 55, pride: 50, skill: 50 };

const byKey = {};
const byLabel = {};
const byWho = {};
const byScene = {};
let total = 0;
for (const node of nodes) {
  const scene = system.sceneFor(node);
  byScene[scene.key] = (byScene[scene.key] || 0) + 1;
  for (const line of node.lines) {
    total++;
    const p = system.portraitFor(line, node, baseStats);
    byKey[p.key] = (byKey[p.key] || 0) + 1;
    byLabel[p.label] = (byLabel[p.label] || 0) + 1;
    byWho[line.who] = p.key;
    const file = join(root, p.src.split("?")[0]);
    if (!existsSync(file)) throw new Error("missing portrait file: " + p.src);
  }
}
for (const scene of Object.values(system.SCENES)) {
  if (!existsSync(join(root, scene.split("?")[0]))) throw new Error("missing scene file: " + scene);
}

// 數值門檻也要能換臉（台詞無關鍵字時）
const statCases = [
  [{ ...baseStats, liver: 90 }, "tired"],
  [{ ...baseStats, money: 300 }, "rich"],
  [{ ...baseStats, pride: 90 }, "sour"],
  [{ ...baseStats, happy: 95 }, "happy"],
  [baseStats, "calm"]
];
for (const [stats, expected] of statCases) {
  const got = system.portraitFor({ who: "旁白", text: "日子就這樣過下去。" }, {}, stats).key;
  if (got !== expected) throw new Error(`stat expression: expected ${expected}, got ${got}`);
}
// 未知說話者要有預設肖像
const unknown = system.portraitFor({ who: "路人甲", text: "借過一下。" }, {}, baseStats);
if (!unknown.src) throw new Error("unknown speaker has no portrait");

console.log(`lines=${total} nodes=${nodes.length}`);
console.log("portrait keys:", JSON.stringify(byKey));
console.log("expression labels:", JSON.stringify(byLabel));
console.log("speaker -> portrait:", JSON.stringify(byWho));
console.log("scene keys (per node):", JSON.stringify(byScene));
const missing = Object.keys(system.PORTRAITS).filter(k => !byKey[k]);
if (missing.length) throw new Error("portraits never triggered by dialogue: " + missing.join(","));
console.log("portrait-test OK: all " + Object.keys(system.PORTRAITS).length + " portraits triggered, all files exist");
