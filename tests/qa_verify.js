const { launch, PORT, sleep } = require('./cdp');
(async () => {
  const { cdp, close } = await launch();
  const errors = [];
  cdp._eventHandler = m => { if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); };
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(900);
  await cdp.eval("window.confirm=function(){return true};window.alert=function(){};localStorage.removeItem('lvyin_spanish_v2');true");
  await cdp.send('Page.reload'); await sleep(800);
  const issues = [];
  const ck = (c, m) => { if (!c) issues.push(m); };

  // 1. 文本题选项不重复（抽 PG-REAL3-C002）
  const qopts = await cdp.eval(`(function(){var p=PASSAGES.find(x=>x.id==='PG-REAL3-C002');return p.quiz[0].options})()`);
  ck(new Set(qopts).size === qopts.length, '题选项仍重复: ' + JSON.stringify(qopts));

  // 2. 重复标题已消除
  const dupTitle = await cdp.eval(`(function(){var s={},d=0;PASSAGES.forEach(function(p){if(s[p.title])d++;s[p.title]=1});return d})()`);
  ck(dupTitle === 0, '仍有重复标题: ' + dupTitle);

  // 3. 之前无可点词的语篇现在有词（PG-NS-CO006）
  const wc = await cdp.eval(`(function(){var p=PASSAGES.find(x=>x.id==='PG-NS-CO006');return p.paras.reduce(function(s,x){return s+x.words.length},0)})()`);
  ck(wc > 0, 'PG-NS-CO006 仍无可点词');

  // 4. HF 无重复词
  const hfdup = await cdp.eval(`(function(){var c=COURSES.find(x=>x.id==='HF'),s={},d=0;c.lessons.forEach(function(l){l.items.forEach(function(it){var k=it.es.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');if(s[k])d++;s[k]=1})});return d})()`);
  ck(hfdup === 0, 'HF 仍有重复词: ' + hfdup);

  // 5. real 全布尔
  const realBad = await cdp.eval(`PASSAGES.filter(function(p){return typeof p.real!=='boolean'}).length`);
  ck(realBad === 0, 'real 非布尔数: ' + realBad);

  // 6. 打开一篇补过词的语篇，确认高亮可点
  await cdp.eval(`(function(){var c=[].slice.call(document.querySelectorAll('#sceneGrid .scene-card')).find(function(x){return x.querySelector('.sc-title').textContent.trim()==='教练与换帅'});c&&c.click();return !!c})()`); await sleep(80);
  await cdp.eval(`document.querySelector('.seg[data-tab=passages]').click()`); await sleep(60);
  // 找到 PG-NS-CO006 卡片
  const opened = await cdp.eval(`(function(){var cards=[].slice.call(document.querySelectorAll('#panePassages .passage-card'));var c=cards.find(function(x){return x.textContent.indexOf('加里塔诺')>=0});if(c)c.click();return !!c})()`); await sleep(100);
  ck(opened, '未找到加里塔诺语篇卡片');
  const hiCount = await cdp.eval(`document.querySelectorAll('#pdBody .pd-word').length`);
  ck(hiCount > 0, '补词语篇高亮数仍为0');

  ck(errors.length === 0, 'JS异常: ' + errors.join(' | '));
  console.log('=== 修复落地验证 ===');
  console.log('题目选项/标题/HF去重/real/高亮 全维度核对');
  console.log('JS异常:', errors.length ? errors.join(' | ') : '无');
  console.log('问题数:', issues.length);
  issues.forEach(i => console.log('  ✗ ' + i));
  if (!issues.length) console.log('全部通过 ✓ | 补词语篇高亮数=' + hiCount);
  await close();
  process.exit(issues.length ? 1 : 0);
})().catch(e => { console.error('测试异常:', e.message); process.exit(2); });
