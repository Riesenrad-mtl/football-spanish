/* 给缺少 form 的词条补 form:[w.w]（这些词的 w.w 本身就能在正文匹配，仅做数据规范化） */
const fs = require('fs');
const path = '/workspace/绿茵西语/js/passages.js';
const PASSAGES = require(path).PASSAGES;
let fixed = 0;
PASSAGES.forEach(p => p.paras.forEach(pa => (pa.words || []).forEach(w => {
  if (!w.form || !w.form.length) { w.form = [w.w]; fixed++; }
})));
function serialize(list) {
  return 'const PASSAGES = [\n' + list.map(p => '  ' + JSON.stringify(p)).join(',\n') + '\n];';
}
let src = fs.readFileSync(path, 'utf8');
const s = src.indexOf('const PASSAGES = [');
const e = src.indexOf('\n];', s) + 3;
src = src.slice(0, s) + serialize(PASSAGES) + src.slice(e);
fs.writeFileSync(path, src);
console.log('补齐 form 词条数:', fixed);
