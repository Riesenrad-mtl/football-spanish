/* 修复语篇理解题重复干扰项：整体重新序列化 PASSAGES 写回，避免题干不唯一的正则误伤 */
const fs = require('fs');
const vm = require('vm');
const { DICT } = require('/workspace/绿茵西语/js/dict.js');

const path = '/workspace/绿茵西语/js/passages.js';
const raw = fs.readFileSync(path, 'utf8');

// 用 vm 在当前脚本里拿到 PASSAGES / SCENES / PASSAGE_CATS（文件末尾有 module.exports 判断，node 里 module 存在，会 export）
const mod = require('/workspace/绿茵西语/js/passages.js');
const PASSAGES = mod.PASSAGES;

// 干扰释义池
const zhPool = [], seen = new Set();
Object.keys(DICT).forEach(k => {
  const zh = DICT[k].split(/[；;]/)[0].trim();
  if (zh && zh.length >= 2 && zh.length <= 10 && !seen.has(zh)) { seen.add(zh); zhPool.push(zh); }
});
let ptr = 0;
function distractor(answerZh, existing) {
  for (let t = 0; t < zhPool.length; t++) {
    const c = zhPool[ptr++ % zhPool.length];
    if (c === answerZh) continue;
    if (existing.some(o => o === c || o.indexOf(c) >= 0 || c.indexOf(o) >= 0)) continue;
    return c;
  }
  return '其他含义';
}

let fixed = 0;
PASSAGES.forEach(p => {
  (p.quiz || []).forEach(q => {
    const seenOpt = {}, dup = [];
    q.options.forEach((o, i) => { if (seenOpt[o] !== undefined) dup.push(i); else seenOpt[o] = i; });
    if (!dup.length) return;
    const answerZh = q.options[q.answer];
    dup.forEach(i => {
      const others = q.options.filter((_, j) => j !== i);
      q.options[i] = distractor(answerZh, others);
    });
    fixed++;
  });
});

// 重新生成文件：保留头部(到 `const PASSAGES = [`)，尾部(从 `];` 之后)
const startMarker = 'const PASSAGES = [\n';
const startIdx = raw.indexOf(startMarker);
const endIdx = raw.indexOf('\n];', startIdx);
if (startIdx < 0 || endIdx < 0) { console.error('未找到 PASSAGES 边界'); process.exit(1); }
const head = raw.slice(0, startIdx + startMarker.length);
const tail = raw.slice(endIdx); // 从 \n]; 开始，保留数组闭合及后续内容

const body = PASSAGES.map(p => '  ' + JSON.stringify(p)).join(',\n');
const out = head + body + tail;
fs.writeFileSync(path, out);
console.log('修复题目数:', fixed, '| 语篇数:', PASSAGES.length, '| 输出字节:', out.length);
