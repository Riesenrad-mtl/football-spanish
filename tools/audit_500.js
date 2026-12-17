/* 终极全量扫描：逐条断言所有数据，累计检查项（>500），报告通过/失败明细 */
const { PASSAGES, SCENES, PASSAGE_CATS } = require('/workspace/绿茵西语/js/passages.js');
const D = require('/workspace/绿茵西语/js/data.js');
const { DICT } = require('/workspace/绿茵西语/js/dict.js');
const { COURSES, ALL_LESSONS, ALL_ITEMS } = D;

let checks = 0, pass = 0;
const fails = [];
function ck(cond, label) {
  checks++;
  if (cond) pass++;
  else fails.push(label);
}
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[¿?¡!.,;:()]/g, '').trim();

/* --- 语篇逐条 --- */
const ids = new Set(), titles = new Set();
PASSAGES.forEach((p, i) => {
  const tag = '语篇' + i + '(' + p.id + ')';
  ck(!!p.id, tag + ' 有id');
  ck(!ids.has(p.id), tag + ' id唯一'); ids.add(p.id);
  ck(!!p.title && p.title.length >= 2, tag + ' 有标题');
  ck(!titles.has(norm(p.title)), tag + ' 标题不重复'); titles.add(norm(p.title));
  ck(!!PASSAGE_CATS[p.cat], tag + ' 合法分类');
  ck(['A2', 'B1', 'B2'].includes(p.level), tag + ' 合法难度');
  ck(typeof p.real === 'boolean', tag + ' real为布尔');
  ck(!!p.source, tag + ' 有来源');
  ck(Array.isArray(p.paras) && p.paras.length > 0, tag + ' 有段落');
  if (p.real) {
    ck(!!p.url, tag + ' 有原文链接');
    if (p.url) { try { ck(!!new URL(p.url).hostname, tag + ' 链接合法'); } catch (e) { ck(false, tag + ' 链接合法'); } }
    ck(!!p.context, tag + ' 有背景说明');
  }
  let wc = 0;
  p.paras.forEach((pa, j) => {
    const pt = tag + '段' + j;
    ck(!!pa.es && pa.es.trim().length > 5, pt + ' 有西语正文');
    ck(!!pa.zh && pa.zh.trim().length > 2, pt + ' 有中文译文');
    ck(pa.zh !== pa.es, pt + ' 中西文不同');
    wc += (pa.words || []).length;
    (pa.words || []).forEach((w, k) => {
      const wt = pt + '词' + k;
      ck(!!w.w && w.w.trim().length > 0, wt + ' 词非空');
      ck(!!w.m && w.m.trim().length > 0, wt + ' 有释义');
      ck(Array.isArray(w.form) && w.form.length > 0, wt + ' 有词形');
      if (w.form && w.form.length) {
        const es = pa.es.toLowerCase();
        ck(w.form.some(f => es.indexOf(String(f).toLowerCase()) >= 0), wt + ' 词形可高亮');
      }
    });
  });
  ck(wc > 0, tag + ' 至少有可点词');
  (p.quiz || []).forEach((q, j) => {
    const qt = tag + '题' + j;
    ck(!!q.q, qt + ' 有题干');
    ck(Array.isArray(q.options) && q.options.length >= 2, qt + ' 选项≥2');
    ck(new Set(q.options).size === q.options.length, qt + ' 选项不重复');
    ck(typeof q.answer === 'number' && q.answer >= 0 && q.answer < q.options.length, qt + ' 答案合法');
    ck(!!q.explain, qt + ' 有解析');
  });
});

/* --- 场景逐条 --- */
SCENES.forEach((s, i) => {
  const st = '场景' + i + '(' + s.name + ')';
  ck(!!s.id && !!s.name && !!s.sub, st + ' 基础字段');
  ck(!!s.color, st + ' 有主题色');
  ck(!!s.desc, st + ' 有描述');
  ck(Array.isArray(s.cats) && s.cats.length > 0, st + ' 有关联分类');
  ck(Array.isArray(s.lessons) && s.lessons.length > 0, st + ' 有关卡');
  (s.lessons || []).forEach(l => {
    const ok = COURSES.some(c => c.id === l) || ALL_LESSONS.some(x => x.id === l);
    ck(ok, st + ' 关卡' + l + '可解析');
  });
  const pc = PASSAGES.filter(p => (s.cats || []).includes(p.cat)).length;
  ck(pc >= 20, st + ' 语篇≥20（实际' + pc + '）');
});

/* --- 课程逐条 --- */
COURSES.forEach((c, i) => {
  const ct = '课程' + i + '(' + c.id + ')';
  ck(!!c.id && !!c.title, ct + ' 基础字段');
  ck(Array.isArray(c.lessons) && c.lessons.length > 0, ct + ' 有子关卡');
  c.lessons.forEach((l, j) => {
    ck(!!l.id && !!l.title, ct + '关' + j + ' 基础字段');
    ck(Array.isArray(l.items) && l.items.length > 0, ct + '关' + j + ' 有词条');
    l.items.forEach((it, k) => {
      ck(!!it.es && !!it.zh, ct + '关' + j + '词' + k + ' 有中西文');
    });
  });
});

/* --- 词典 --- */
ck(Object.keys(DICT).length > 100, '词典词条>100');
Object.entries(DICT).forEach(([k, v], i) => {
  ck(!!k && !!v, '词典项' + i + ' 有键值');
});

/* --- 汇总 --- */
const rate = (pass / checks * 100).toFixed(2);
console.log('=== 终极全量扫描 ===');
console.log('总检查项:', checks, '| 通过:', pass, '| 失败:', fails.length, '| 通过率:', rate + '%');
if (fails.length) {
  console.log('--- 失败明细(前50) ---');
  fails.slice(0, 50).forEach(f => console.log('  ✗ ' + f));
} else {
  console.log('全部通过 ✓');
}
require('fs').writeFileSync('/workspace/绿茵西语/data/final_scan.json', JSON.stringify({ checks, pass, fail: fails.length, fails }, null, 2));
