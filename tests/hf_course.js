/* 语篇高频词专项课程验证 */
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
  res.totalLessons = await cdp.eval('TOTAL_LESSONS');
  res.totalItems = await cdp.eval('TOTAL_ITEMS');
  res.hf = await cdp.eval(`(() => {
    const c = COURSES.find(x=>x.id==='HF');
    return {lessons:c.lessons.length, items:c.lessons.reduce((a,l)=>a+l.items.length,0),
      perLesson:c.lessons.map(l=>l.items.length),
      first:c.lessons[0].items.slice(0,3).map(i=>i.es+':'+i.zh)};
  })()`);
  // 先进入场景，再进核心词汇tab，检查HF关卡是否显示
  await cdp.eval("document.querySelector('#sceneGrid .scene-card').click()");
  await sleep(250);
  await cdp.eval("document.querySelector('[data-tab=words]').click()");
  await sleep(250);
  res.hfGroupVisible = await cdp.eval("document.getElementById('paneWords').innerText.includes('语篇高频词')");
  res.hfLessonCount = await cdp.eval("document.querySelectorAll('#paneWords [data-lesson]').length");
  // 覆盖率
  res.coverage = await cdp.eval(`(() => {
    const norm=w=>String(w||'').toLowerCase().replace(/^(el|la|los|las|un|una|de|del)\\s+/,'').trim();
    const cw=new Set(ALL_ITEMS.map(x=>norm(x.es)));
    const f={};PASSAGES.filter(p=>p.real).forEach(p=>p.paras.forEach(pa=>
      (pa.es||'').toLowerCase().match(/[a-záéíóúñü]+/g).forEach(w=>{if(w.length>2)f[w]=(f[w]||0)+1;})));
    const af=Object.entries(f).filter(([w,n])=>n>=3);
    const cov=af.filter(([w])=>cw.has(w));
    const totOcc=af.reduce((a,[w,n])=>a+n,0), covOcc=cov.reduce((a,[w,n])=>a+n,0);
    return {words:af.length, covered:cov.length, pct:(cov.length/af.length*100).toFixed(1),
      weighted:(covOcc/totOcc*100).toFixed(1)};
  })()`);
  console.log(JSON.stringify(res, null, 2));
  console.log('=== JS错误 ===');
  console.log(errors.length ? errors.join('\n') : '无');
  const problems = [];
  if (res.hf.lessons < 10) problems.push('HF关卡不足10关');
  if (res.hf.items < 300) problems.push('HF词条不足300');
  if (res.hf.perLesson.some(n => n < 20)) problems.push('有关卡词数不足20');
  if (!res.hfGroupVisible) problems.push('语篇高频词组未显示');
  // 语料库扩到432篇后长尾专业词增多，简单词数覆盖率基线随分母上升而下移；加权覆盖率更能反映高频词掌握情况
  if (parseFloat(res.coverage.pct) < 24) problems.push('语篇词覆盖率过低');
  if (parseFloat(res.coverage.weighted) < 45) problems.push('词频加权覆盖率过低');
  console.log('=== 问题数:', problems.length, '===');
  problems.forEach(p => console.log(' -', p));
  await close();
})();
