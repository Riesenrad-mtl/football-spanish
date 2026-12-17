/* 真实原文语篇专项回归 */
const { launch, PORT, sleep } = require('./cdp');
(async () => {
  const { cdp, close } = await launch();
  const errors = [];
  cdp._eventHandler = (m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push('console.error');
  };
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await sleep(1200);
  const res = {};
  res.total = await cdp.eval('PASSAGES.length');
  res.real = await cdp.eval("PASSAGES.filter(p=>p.real).length");
  res.realWithUrl = await cdp.eval("PASSAGES.filter(p=>p.real&&p.url).length");
  res.writtenNoUrl = await cdp.eval("PASSAGES.filter(p=>!p.real&&!p.url).length");
  res.writtenLabeled = await cdp.eval("PASSAGES.filter(p=>!p.real&&/教学编写/.test(p.source)).length");
  res.barca = await cdp.eval("PASSAGES.filter(p=>p.club==='巴萨').length");
  res.ligaOthers = await cdp.eval("JSON.stringify(['马竞','塞维利亚','瓦伦西亚','贝蒂斯','毕尔巴鄂','皇家社会'].map(c=>c+':'+PASSAGES.filter(p=>p.club===c&&p.real).length))");
  res.ligaRealTotal = await cdp.eval("PASSAGES.filter(p=>p.real&&/laliga\\.com/.test(p.url)).length");
  res.dupIds = await cdp.eval("PASSAGES.length-new Set(PASSAGES.map(p=>p.id)).size");
  // 每场景真实+总数
  res.sceneCoverage = await cdp.eval(`JSON.stringify(SCENES.map(s=>{
    const all=PASSAGES.filter(p=>(s.cats||[]).indexOf(p.cat)>=0);
    return s.name+':'+all.length+'(真实'+all.filter(p=>p.real).length+')';
  }))`);
  // 进入 press 场景，检查第一个卡片是不是真实原文，徽章是否显示
  await cdp.eval("document.querySelector('#sceneGrid .scene-card').click()");
  await sleep(250);
  await cdp.eval("document.querySelector('[data-tab=passages]').click()");
  await sleep(250);
  res.firstCardReal = await cdp.eval("document.querySelector('.passage-card .pc-real')?.textContent||''");
  res.badgeCount = await cdp.eval("document.querySelectorAll('.pc-real').length");
  // 打开第一个真实语篇，检查原文链接、翻译、点词
  await cdp.eval("document.querySelector('.passage-card').click()");
  await sleep(300);
  res.pdTitle = await cdp.eval("document.getElementById('pdTitle').textContent");
  res.sourceLink = await cdp.eval("document.getElementById('pdSourceLink').href");
  res.sourceLinkVisible = await cdp.eval("!document.getElementById('pdSourceLink').classList.contains('hidden')");
  res.paraCount = await cdp.eval("document.querySelectorAll('.pd-para').length");
  res.zhVisible = await cdp.eval("document.querySelectorAll('.pd-zh').length>0");
  res.clickWords = await cdp.eval("document.querySelectorAll('.pd-word').length");
  // 找一个真实语篇里的西语首段和中文首段是否不同语言
  res.firstEs = await cdp.eval("(document.querySelector('.pd-es')||{}).textContent||''");
  res.firstZh = await cdp.eval("(document.querySelector('.pd-zh')||{}).textContent||''");
  console.log(JSON.stringify(res, null, 2));
  console.log('=== JS错误 ===');
  console.log(errors.length ? errors.join('\n') : '无');
  // 断言
  const problems = [];
  if (res.real < 170) problems.push('真实语篇不足170篇');
  if (res.ligaRealTotal < 20) problems.push('西甲其他球队真实语篇不足20篇');
  if (/:0/.test(res.ligaOthers)) problems.push('有西甲球队无真实语篇');
  if (res.realWithUrl !== res.real) problems.push('有真实语篇缺链接');
  if (res.writtenNoUrl < 170) problems.push('自编语篇未清空误导链接');
  if (!res.firstCardReal.includes('官网原文')) problems.push('真实卡片未置顶或无徽章');
  if (!res.sourceLinkVisible || !/realmadrid\.com|fcbarcelona\.es|laliga\.com/.test(res.sourceLink)) problems.push('原文链接异常');
  if (!res.zhVisible) problems.push('中文对照未显示');
  if (res.clickWords < 5) problems.push('可点词过少');
  if (!/[\u4e00-\u9fa5]/.test(res.firstZh)) problems.push('中文对照非中文');
  if (res.barca < 25) problems.push('巴萨真实语篇不足25篇');
  if (res.dupIds > 0) problems.push('存在重复ID '+res.dupIds+'篇');
  console.log('=== 问题数:', problems.length, '===');
  problems.forEach(p => console.log(' -', p));
  await close();
})();
