/* 全量数据审计：真实性 + 正确性 + 一致性，静态加载数据逐项检查 */
const { PASSAGES, SCENES, PASSAGE_CATS } = require('/workspace/绿茵西语/js/passages.js');
const D = require('/workspace/绿茵西语/js/data.js');
const { COURSES, ALL_LESSONS, ALL_ITEMS } = D;
const fs = require('fs');

const issues = [];
let n = 0;
function bad(cat, msg) { issues.push({ cat, msg: (++n) + '. [' + cat + '] ' + msg }); }

function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[¿?¡!.,;:()]/g, '').replace(/\s+/g, ' ').trim(); }

/* ========== 1. 语篇基础字段 ========== */
const idSet = {};
const titleSet = {};
PASSAGES.forEach((p, i) => {
  const tag = '#' + i + ' ' + (p.id || '无ID');
  if (!p.id) bad('字段', tag + ' 缺 id');
  if (idSet[p.id]) bad('重复', tag + ' id 与前面重复: ' + p.id);
  idSet[p.id] = 1;
  if (!p.title || !p.title.trim()) bad('字段', tag + ' 缺标题');
  if (!p.cat) bad('字段', tag + ' 缺 cat');
  else if (!PASSAGE_CATS[p.cat]) bad('分类', tag + ' cat 未在 PASSAGE_CATS: ' + p.cat);
  if (!p.level || !['A2', 'B1', 'B2'].includes(p.level)) bad('字段', tag + ' level 非法: ' + p.level);
  if (!p.paras || !p.paras.length) bad('字段', tag + ' 无段落');
  // real 缺失(undefined)按 false 处理，仅提示规范性问题，不算功能性错误
  if (p.real === undefined) bad('字段规范', tag + ' real 字段缺失（应显式 false）');
  // url 真实性检查
  if (p.real) {
    if (!p.url) bad('真实链接', tag + ' 标记real但无 url');
    else {
      try {
        const u = new URL(p.url);
        if (!/^https?:$/.test(u.protocol)) bad('真实链接', tag + ' 协议异常: ' + p.url);
        const host = u.hostname.replace(/^www\./, '');
        const okHosts = ['realmadrid.com', 'fcbarcelona.es', 'fcbarcelona.com', 'laliga.com', 'as.com', 'marca.com', 'uefa.com'];
        if (!okHosts.some(h => host === h || host.endsWith('.' + h))) bad('真实链接', tag + ' 非预期来源域名: ' + host);
      } catch (e) { bad('真实链接', tag + ' URL无法解析: ' + p.url); }
    }
  }
  if (!p.source || !p.source.trim()) bad('字段', tag + ' 缺 source');
});

/* ========== 2. 标题重复（原文标题相似的才算问题，先精确重复） ========== */
PASSAGES.forEach((p, i) => {
  const k = norm(p.title);
  if (titleSet[k]) bad('重复标题', '《' + p.title + '》 与《' + titleSet[k] + '》标题完全相同');
  else titleSet[k] = p.title;
});

/* ========== 3. 段落对齐与可点词 ========== */
PASSAGES.forEach((p, i) => {
  p.paras.forEach((pa, j) => {
    const tag = p.id + ' 段' + (j + 1);
    if (!pa.es || !pa.es.trim()) bad('段落', tag + ' 西语正文为空');
    if (!pa.zh || !pa.zh.trim()) bad('段落', tag + ' 中文译文为空');
    if (pa.zh && pa.zh === pa.es) bad('段落', tag + ' 中西文完全相同（疑似未翻译）');
    (pa.words || []).forEach((w, k) => {
      if (!w.w || !w.w.trim()) bad('可点词', tag + ' 词' + k + ' 空词');
      if (!w.m || !w.m.trim()) bad('可点词', tag + ' 词「' + w.w + '」缺释义');
      // form 是正文中实际出现的变体词形（用于高亮匹配），至少应有一个 form 能在本段西语里匹配到
      if (w.form && w.form.length) {
        const hit = w.form.some(f => f && pa.es.toLowerCase().indexOf(String(f).toLowerCase()) >= 0);
        if (!hit && pa.es.toLowerCase().indexOf(String(w.w).toLowerCase()) < 0)
          bad('词形', tag + ' 词「' + w.w + '」及 form 均未在正文中出现: ' + w.form.join('/'));
      }
    });
  });
});

/* ========== 4. 理解题答案正确性 ========== */
PASSAGES.forEach((p, i) => {
  (p.quiz || []).forEach((q, j) => {
    const tag = p.id + ' 题' + (j + 1);
    if (!q.q || !q.q.trim()) bad('题目', tag + ' 题干为空');
    if (!Array.isArray(q.options) || q.options.length < 2) bad('题目', tag + ' 选项不足');
    else {
      if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) bad('题目', tag + ' 答案索引越界: ' + q.answer);
      const opts = q.options.map(norm);
      if (new Set(opts).size !== opts.length) bad('题目', tag + ' 选项重复（正确答案可能不唯一）');
    }
  });
});

/* ========== 5. 场景关联性 ========== */
const courseIds = COURSES.map(c => c.id);
const lessonIds = ALL_LESSONS.map(l => l.id);
SCENES.forEach(s => {
  if (!s.id || !s.name) bad('场景', '场景缺 id/name');
  (s.cats || []).forEach(c => { if (!PASSAGE_CATS[c]) bad('场景', s.name + ' 关联了未知分类: ' + c); });
  (s.lessons || []).forEach(l => { if (!courseIds.includes(l) && !lessonIds.includes(l)) bad('场景', s.name + ' 关联了未知课程/关卡: ' + l); });
  const hasP = PASSAGES.some(p => (s.cats || []).indexOf(p.cat) >= 0);
  if (!hasP) bad('场景', s.name + ' 无任何语篇');
});

/* ========== 6. 课程词条 ========== */
const itemKey = {};
COURSES.forEach(c => {
  if (!c.id || !c.title) bad('课程', '课程缺 id/title');
  if (!c.lessons || !c.lessons.length) bad('课程', c.id + ' 无关卡');
  c.lessons.forEach(l => {
    if (!l.id || !l.title) bad('关卡', c.id + ' 有关卡缺 id/title');
    if (!l.items || !l.items.length) bad('关卡', l.id + ' 无词条');
    l.items.forEach(it => {
      if (!it.es || !it.zh) bad('词条', l.id + ' 有词条缺 es/zh');
    });
  });
});

/* ========== 7. HF 课程重复词 ========== */
const hf = COURSES.find(c => c.id === 'HF');
if (hf) {
  const seen = {}, dup = [];
  hf.lessons.forEach(l => l.items.forEach(it => {
    const k = norm(it.es);
    if (seen[k]) dup.push(it.es); seen[k] = 1;
  }));
  if (dup.length) bad('HF重复', 'HF 课程有重复词: ' + dup.slice(0, 10).join(', ') + (dup.length > 10 ? '…共' + dup.length : ''));
}

/* ========== 输出 ========== */
const byCat = {};
issues.forEach(i => { byCat[i.cat] = (byCat[i.cat] || 0) + 1; });
console.log('=== 全量数据审计：共 ' + issues.length + ' 项 ===');
console.log('分类统计:', JSON.stringify(byCat));
console.log('');
issues.slice(0, 120).forEach(i => console.log(i.msg));
if (issues.length > 120) console.log('...还有 ' + (issues.length - 120) + ' 项，完整清单见 audit_report.json');

fs.writeFileSync('/workspace/绿茵西语/data/audit_report.json', JSON.stringify({ total: issues.length, byCat, issues }, null, 2));
