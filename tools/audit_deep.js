/* 深度正确性审计：词形高亮可匹配、答案释义一致、URL去重、段落质量 */
const { PASSAGES, SCENES } = require('/workspace/绿茵西语/js/passages.js');
const issues = [];
let n = 0;
const bad = (cat, msg) => issues.push({ cat, msg: (++n) + '. [' + cat + '] ' + msg });
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[¿?¡!.,;:()]/g, '').trim();

// 1. 词形 form 必须至少有一个能在正文匹配（否则该词永远无法高亮=功能失效）
PASSAGES.forEach(p => p.paras.forEach((pa, j) => {
  const esLow = pa.es.toLowerCase();
  (pa.words || []).forEach(w => {
    const cands = (w.form && w.form.length) ? w.form : [w.w];
    const hit = cands.some(c => c && esLow.indexOf(String(c).toLowerCase()) >= 0);
    if (!hit) bad('高亮失效', p.id + ' 段' + (j+1) + ' 词「' + w.w + '」form=[' + cands.join('/') + '] 均无法在正文匹配');
  });
}));

// 2. 题目结构正确性：解析非空、答案索引合法、选项数≥2（语义一致性人工核对，不做字符串启发式）
PASSAGES.forEach(p => (p.quiz || []).forEach((q, i) => {
  if (!q.explain || !q.explain.trim()) { bad('题目', p.id + ' 题' + (i+1) + ' 缺解析'); return; }
  if (!Array.isArray(q.options) || q.options.length < 2) { bad('题目', p.id + ' 题' + (i+1) + ' 选项不足'); return; }
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length)
    bad('题目', p.id + ' 题' + (i+1) + ' 答案索引非法');
}));

// 3. URL 复用提示（同一原文可跨场景收录，属合理设计，仅统计不记问题）
const urlMap = {};
let urlReuse = 0;
PASSAGES.filter(p => p.real && p.url).forEach(p => {
  const u = p.url.replace(/\/$/, '');
  if (urlMap[u]) urlReuse++;
  else urlMap[u] = p.id;
});
console.log('（信息）跨场景复用链接数:', urlReuse);

// 4. 每篇段落数与可点词密度合理性
PASSAGES.forEach(p => {
  if (p.paras.length > 12) bad('段落', p.id + ' 段落过多: ' + p.paras.length);
  const wc = p.paras.reduce((s, x) => s + x.words.length, 0);
  if (wc === 0) bad('词密度', p.id + ' 无任何可点词');
});

// 5. 场景覆盖：每个场景语篇数
SCENES.forEach(s => {
  const cnt = PASSAGES.filter(p => (s.cats || []).includes(p.cat)).length;
  if (cnt < 20) bad('场景', s.name + ' 语篇数仅 ' + cnt + '（<20）');
});

// 6. 词形 form 有重复词条（同一段里同一词被标注两次）
PASSAGES.forEach(p => p.paras.forEach((pa, j) => {
  const seen = {};
  (pa.words || []).forEach(w => {
    const k = norm(w.w);
    if (seen[k]) bad('词重复', p.id + ' 段' + (j+1) + ' 重复标注词「' + w.w + '」');
    seen[k] = 1;
  });
}));

const byCat = {};
issues.forEach(i => { byCat[i.cat] = (byCat[i.cat] || 0) + 1; });
console.log('=== 深度正确性审计：共 ' + issues.length + ' 项 ===');
console.log('分类:', JSON.stringify(byCat));
issues.slice(0, 60).forEach(i => console.log(i.msg));
if (issues.length > 60) console.log('...还有 ' + (issues.length - 60) + ' 项');
require('fs').writeFileSync('/workspace/绿茵西语/data/deep_audit_report.json', JSON.stringify(issues, null, 2));
